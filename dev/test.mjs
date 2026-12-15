import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const {
  BASE_URL: base,
  ADMIN_TOKEN: owner,
  LNBITS_CORE_PATH: core,
  SATSDICE_SOURCE: original
} = process.env
assert.ok(/^http:\/\/127\.0\.0\.1:\d+$/.test(base))
const require = createRequire(core + '/package.json')
const {chromium} = require('playwright')
const zx = require('zxing-wasm/reader')
zx.setZXingModuleOverrides({
  wasmBinary: readFileSync(
    require.resolve('zxing-wasm/reader/zxing_reader.wasm')
  )
})
const endpoint = '/api/v1/ext/satroll'
async function api(path, method = 'GET', key) {
  const res = await fetch(base + path, {
    method,
    headers: key ? {'X-Api-Key': key} : {Authorization: 'Bearer ' + owner}
  })
  assert.ok(res.ok, 'Failed ' + method)
  return res.json()
}
const [game] = await api(endpoint + '/links')
const legacyGame = original
  ? (
      await api(
        '/satsdice/api/v1/links',
        'GET',
        (await api('/api/v1/auth')).wallets[0].inkey
      )
    )[0]
  : null
async function decode(image) {
  const [qr] = await zx.readBarcodesFromImageFile(
    new Blob([image], {type: 'image/png'})
  )
  assert.ok(qr?.text, 'QR unreadable')
  return qr.text
}
const browser = await chromium.launch()
try {
  for (const [width, height] of [
    [1440, 960],
    [390, 844]
  ]) {
    for (const dark of [false, true]) {
      for (const legacy of original ? [true, false] : [false]) {
        const context = await browser.newContext({
          viewport: {width, height},
          timezoneId: 'UTC'
        })
        const page = await context.newPage()
        page.setDefaultTimeout(15000)
        const errors = []
        page.on('pageerror', err =>
          errors.push(err.name + ' ' + err.message.slice(0, 120))
        )
        page.on('console', m => {
          if (m.type() === 'error' || /content security policy/i.test(m.text()))
            errors.push(m.text().split('?')[0].slice(0, 160))
        })
        await page.addInitScript(() => {
          if (window === window.top && location.protocol === 'http:')
            localStorage.setItem('lnbits.disclaimerShown', 'true')
        })
        const name =
          (legacy ? 'satsdice' : 'satroll') +
          '-' +
          width +
          (dark ? '-dark' : '-light')
        const shot = async label => {
          await page.waitForTimeout(425)
          await page.screenshot({
            path: 'dist/' + name + '-' + label + '.png',
            fullPage: true
          })
        }
        const prefix = legacy ? '/satsdice/' : '/ext/satroll'
        const ui = legacy
          ? page
          : page.frameLocator('iframe.wasm-extension-frame')
        try {
          await context.addCookies([
            {name: 'cookie_access_token', value: owner, url: base},
            {name: 'is_lnbits_user_authorized', value: 'true', url: base}
          ])
          await page.goto(base + prefix + '?dark=' + dark)
          await ui.getByText('Coffee draw', {exact: true}).first().waitFor()
          await ui
            .locator(dark ? 'body.body--dark' : 'body.body--light')
            .waitFor()
          await shot('admin')
          await ui
            .getByRole('button', {name: 'New satsdice', exact: true})
            .click()
          await ui.getByText('Title *', {exact: true}).waitFor()
          await shot('form')
          if (!legacy) {
            const form = ui.locator('.q-dialog')
            await form.locator('.q-select').first().click()
            await ui.getByText('LNbits wallet', {exact: true}).first().click()
            await form.locator('input[type="text"]').last().fill('Browser test')
            await form
              .getByRole('button', {name: 'Create satsdice', exact: true})
              .click()
            await ui.getByText('Browser test', {exact: true}).waitFor()
            const row = ui.locator('tbody tr').filter({hasText: 'Browser test'})
            await row.getByRole('button', {name: 'Edit'}).click()
            await form.locator('input[type="text"]').last().fill('Renamed')
            await form.getByRole('button', {name: 'Update flip link'}).click()
            await ui.getByText('Renamed', {exact: true}).waitFor()
            await ui
              .locator('tbody tr')
              .filter({hasText: 'Renamed'})
              .getByRole('button', {name: 'Delete'})
              .click()
            await ui.getByRole('button', {name: 'OK', exact: true}).click()
            await ui
              .getByText('Renamed', {exact: true})
              .waitFor({state: 'hidden'})
            await ui.getByRole('button', {name: 'Show QR code'}).click()
            await form.locator('svg.code').waitFor()
            await form.getByRole('button', {name: 'Close', exact: true}).click()
          }
          await page.goto('about:blank')
          await context.clearCookies()
          await page.goto(
            base +
              prefix +
              (legacy ? legacyGame.id : '/' + game.id) +
              '?dark=' +
              dark
          )
          await ui
            .getByText(/Chance of winning/)
            .first()
            .waitFor()
          await ui
            .locator(dark ? 'body.body--dark' : 'body.body--light')
            .waitFor()
          const qr = ui.locator('.qrcode__wrapper svg').first()
          await qr.waitFor()
          await shot('public')
          if (!legacy) {
            const payload = await decode(await qr.screenshot())
            assert.match(payload, /^LIGHTNING:LNURL1/)
            const decoded = execFileSync(
              process.env.TEST_PYTHON,
              [
                '-c',
                'import lnurl,sys; print(lnurl.url_decode(sys.argv[1]))',
                payload.split(':')[1]
              ],
              {encoding: 'utf8'}
            ).trim()
            assert.equal(decoded, base + endpoint + '/lnurlp/' + game.id)
            await ui.getByRole('tab', {name: /lud17/i}).click()
            await page.waitForTimeout(350)
            assert.equal(
              await decode(await qr.screenshot()),
              decoded.replace('http:', 'lnurlp:')
            )
            await ui.getByRole('button', {name: 'Save SVG'}).click()
            const preview = ui.locator('img[alt="LNURL QR code"]')
            await preview.waitFor()
            assert.equal(
              await decode(await preview.screenshot()),
              decoded.replace('http:', 'lnurlp:')
            )
            await ui.getByRole('button', {name: 'Close', exact: true}).click()
            await ui.getByRole('button', {name: 'Print', exact: true}).click()
            await page.getByText('Print document?').waitFor()
            await page.getByRole('button', {name: 'OK', exact: true}).click()
            const printed = await page
              .frameLocator('iframe[title="Extension print preview"]')
              .locator('img')
              .evaluate(image => ({
                title: image.ownerDocument.body.textContent,
                src: image.getAttribute('src')
              }))
            assert.equal(printed.title, game.title)
            assert.ok(printed.src.startsWith('data:image/png;base64,'))
            assert.equal(
              await decode(Buffer.from(printed.src.split(',')[1], 'base64')),
              decoded.replace('http:', 'lnurlp:')
            )
            if (width === 390 && !dark) {
              const mock = await page.addInitScript(() => {
                window.NDEFReader = class {
                  async write(message) {
                    window.ndef = message
                  }
                }
              })
              await page.reload()
              const button = ui.getByRole('button', {name: 'Write NFC tag'})
              await button.click()
              await ui.getByText('NFC tag written.').waitFor()
              assert.deepEqual(await button.evaluate(() => window.ndef), {
                records: [{recordType: 'url', data: payload, lang: 'en'}]
              })
              await ui.getByRole('tab', {name: /lud17/i}).click()
              await button.click()
              assert.deepEqual(await button.evaluate(() => window.ndef), {
                records: [
                  {
                    recordType: 'url',
                    data: decoded.replace('http:', 'lnurlp:'),
                    lang: 'en'
                  }
                ]
              })
              await mock.dispose()
            }
            assert.deepEqual(errors, [])
          }
          for (const outcome of ['LOSS', 'WIN']) {
            const url = new URL(
              process.env[(legacy ? 'OLD_' : 'NEW_') + outcome]
            )
            url.searchParams.set('dark', String(dark))
            try {
              await page.goto(url.href)
              await ui
                .getByText(
                  outcome === 'WIN'
                    ? /Congrats! You have won 16sats/
                    : /You lost/
                )
                .first()
                .waitFor()
              if (outcome === 'WIN') {
                const code = ui.locator('.qrcode__wrapper svg').first()
                await code.waitFor()
                if (!legacy)
                  assert.ok(
                    (await decode(await code.screenshot())).startsWith(
                      'LIGHTNING:LNURL1'
                    )
                  )
              }
              await page.waitForTimeout(425)
              await page.screenshot({
                path: 'dist/' + name + '-' + outcome.toLowerCase() + '.png',
                fullPage: true,
                mask: [ui.locator('.qrcode__wrapper')]
              })
              if (!legacy) assert.deepEqual(errors, [])
            } catch (e) {
              throw new Error(
                outcome + ' screen verification failed (' + e.name + ')'
              )
            }
          }
          console.log('PASS', name)
        } catch (e) {
          console.error(name, errors)
          throw e
        } finally {
          await context.close()
        }
      }
    }
  }
} finally {
  await browser.close()
}
