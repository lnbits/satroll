// Adapted from Satsdice, copyright 2023 LNbits. Components are precompiled.
const {request, call, followTheme} = window.satrollBridge
const base = new URL(location.href).origin
const payUrl = id => base + '/api/v1/ext/satroll/lnurlp/' + id
const notify = message => Quasar.Notify.create({type: 'positive', message})
const error = e =>
  Quasar.Notify.create({
    type: 'negative',
    message: e.message || 'Request failed.'
  })
const open = url => request({action: 'navigation.open_new_tab', url})
const print = async (qr, title) => {
  const target = document.createElement('div')
  const label = document.createElement('div')
  label.style.cssText =
    'text-align:center; font-family:sans-serif; font-size:12pt; width:56mm; margin:3mm auto; break-inside:avoid; overflow-wrap:anywhere'
  const heading = document.createElement('div')
  heading.textContent = title
  const image = document.createElement('img')
  image.alt = 'LNURL QR code'
  image.width = image.height = 192
  try {
    Vue.render(
      Vue.h(QrcodeVue.QrcodeCanvas, {
        value: qr,
        size: Math.round(576 / (window.devicePixelRatio || 1)),
        margin: 4,
        level: 'M'
      }),
      target
    )
    await Vue.nextTick()
    image.src = target.querySelector('canvas').toDataURL('image/png')
  } finally {
    Vue.render(null, target)
  }
  label.append(heading, image)
  return request({action: 'ui.print_document', html: label.outerHTML})
}
async function copy(value) {
  try {
    await Quasar.copyToClipboard(value)
    notify('Copied to clipboard!')
  } catch {
    Quasar.Dialog.create({
      title: 'Copy this value',
      prompt: {model: value, type: 'textarea', readonly: true}
    })
  }
}

// BIP-173 with the LNURL human-readable prefix and no address-length restriction.
function encode(url) {
  const values = []
  let acc = 0,
    bits = 0
  for (const byte of new TextEncoder().encode(url)) {
    acc = (acc << 8) | byte
    bits += 8
    while (bits >= 5) {
      bits -= 5
      values.push((acc >>> bits) & 31)
    }
  }
  if (bits) values.push((acc << (5 - bits)) & 31)
  const hrp = [...'lnurl'].map(c => c.charCodeAt(0))
  const generators = [
    0x3b6a57b2, 0x26508e6d, 0x1ea119fa, 0x3d4233dd, 0x2a1462b3
  ]
  let check = 1
  for (const v of [
    ...hrp.map(n => n >>> 5),
    0,
    ...hrp.map(n => n & 31),
    ...values,
    0,
    0,
    0,
    0,
    0,
    0
  ]) {
    const top = check >>> 25
    check = ((check & 0x1ffffff) << 5) ^ v
    for (let i = 0; i < 5; i++) if ((top >>> i) & 1) check ^= generators[i]
  }
  check ^= 1
  for (let i = 5; i >= 0; i--) values.push((check >>> (5 * i)) & 31)
  return (
    'LIGHTNING:LNURL1' +
    values.map(n => 'QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L'[n]).join('')
  )
}
const code = {
  render: codeView,
  props: {
    url: String,
    title: String,
    prefix: {type: String, default: 'lnurlp'}
  },
  emits: ['change'],
  data: () => ({
    tab: 'bech32',
    preview: false,
    image: '',
    nfc: 'NDEFReader' in window
  }),
  computed: {
    payload() {
      return this.tab === 'bech32'
        ? encode(this.url)
        : this.url.replace(/^https?:/, this.prefix + ':')
    }
  },
  watch: {
    payload: {
      immediate: true,
      handler(value) {
        this.$emit('change', value)
      }
    }
  },
  methods: {
    copy,
    print,
    async writeTag() {
      notify('Tap an NFC tag to write this LNURL.')
      await new NDEFReader().write({
        records: [{recordType: 'url', data: this.payload, lang: 'en'}]
      })
      notify('NFC tag written.')
    },
    saveImage() {
      const node = this.$refs.qr.$el.cloneNode(true)
      node.removeAttribute('class')
      this.image =
        'data:image/svg+xml;charset=utf-8,' +
        encodeURIComponent(new XMLSerializer().serializeToString(node))
      this.preview = true
    }
  }
}
const initial = () => ({
  wallet: null,
  title: '',
  min_bet: 10,
  max_bet: 1000,
  haircut: 0,
  multiplier: 1.5,
  disposable: true
})
const admin = {
  render: adminView,
  data: () => ({
    wallets: [],
    payLinks: [],
    loading: true,
    saving: false,
    lnurl: '',
    payLinksTable: {pagination: {rowsPerPage: 5}},
    formDialog: {show: false, data: initial()},
    qrCodeDialog: {show: false, data: null},
    endpoints: [
      ['List satsdices', 'GET', '/links'],
      ['Get a satsdice link', 'GET', '/links/{link_id}'],
      ['Create a satsdice link', 'POST', '/links'],
      ['Update a satsdice link', 'PUT', '/links/{link_id}'],
      ['Delete a satsdice link', 'DELETE', '/links/{link_id}'],
      ['Check withdrawal hash', 'GET', '/withdraws/{the_hash}/{lnurl_id}']
    ].map(([name, method, path]) => ({
      name,
      method,
      path,
      body: ['POST', 'PUT'].includes(method)
        ? JSON.stringify({
            ...initial(),
            title: 'Coffee',
            wallet: 'wallet-id',
            base_url: base,
            chance: 60
          })
        : ''
    }))
  }),
  computed: {
    activeUrl() {
      return payUrl(this.qrCodeDialog.data.id)
    },
    shareUrl() {
      return base + '/ext/satroll/' + this.qrCodeDialog.data.id
    },
    chanceValueCalc() {
      const {multiplier, haircut} = this.formDialog.data
      return (100 / multiplier - haircut - 10 / multiplier).toFixed(2)
    }
  },
  async mounted() {
    this.wallets = await call('/wallets')
    await this.refresh()
  },
  methods: {
    open,
    copy,
    print,
    async refresh() {
      this.loading = true
      try {
        this.payLinks = await call('/links?all_wallets=true')
      } finally {
        this.loading = false
      }
    },
    newLink() {
      this.formDialog = {show: true, data: initial()}
    },
    closeFormDialog() {
      this.formDialog.data = initial()
    },
    openQrCodeDialog(id) {
      this.qrCodeDialog = {
        show: true,
        data: this.payLinks.find(l => l.id === id)
      }
    },
    openUpdateDialog(id) {
      this.formDialog = {
        show: true,
        data: {...this.payLinks.find(l => l.id === id)}
      }
    },
    deletePayLink(id) {
      Quasar.Dialog.create({
        message: 'Are you sure you want to delete this pay link?',
        cancel: true
      }).onOk(async () => {
        try {
          await call('/links/' + id, 'DELETE')
          await this.refresh()
        } catch (e) {
          error(e)
        }
      })
    },
    async sendFormData() {
      if (this.saving) return
      const data = {
        ...this.formDialog.data,
        chance: Number(this.chanceValueCalc),
        base_url: base
      }
      if (
        !data.wallet ||
        !data.title ||
        data.chance < 0 ||
        data.haircut < 0 ||
        !Number.isSafeInteger(data.min_bet) ||
        !Number.isSafeInteger(data.max_bet) ||
        data.min_bet < 1 ||
        data.max_bet < data.min_bet
      )
        throw new Error('Review the wallet, title, bet sizes and odds.')
      const maxAmount = Number(
        (BigInt(data.max_bet) * BigInt(Math.round(data.multiplier * 100))) / 100n
      )
      if (!Number.isSafeInteger(maxAmount) || maxAmount < 1)
        throw new Error('Review the maximum prize.')
      this.saving = true
      try {
        const {approved, grant} = await request({
          action: 'permissions.request_background_payment',
          grant: {
            walletId: data.wallet,
            maxAmount,
            destinationPolicy: 'external_allowed'
          }
        })
        if (
          !approved ||
          grant?.destination_policy !== 'external_allowed' ||
          grant.max_amount < maxAmount
        )
          throw new Error(
            'Approve prize payments up to ' +
              maxAmount +
              ' sats on this wallet.'
          )
        await call(
          data.id ? '/links/' + data.id : '/links',
          data.id ? 'PUT' : 'POST',
          data
        )
        this.formDialog.show = false
        await this.refresh()
      } finally {
        this.saving = false
      }
    }
  }
}

function publicPage(context) {
  const {link_id: id, bet} = context.routeParams
  if (!/^[a-f0-9]{64}$/.test(id) || (bet && !/^[a-f0-9]{64}$/.test(bet)))
    throw new Error('Unknown link.')
  let timer
  return {
    render: publicView,
    data: () => ({bet, data: {}, message: '', busy: false}),
    computed: {
      done() {
        return ['paid', 'lost', 'expired'].includes(this.data.state)
      },
      url() {
        return bet ? this.data.withdraw : this.data.id ? payUrl(id) : null
      },
      heading() {
        return bet
          ? 'Congrats! You have won ' +
              this.data.value +
              'sats (you must claim the sats now)'
          : 'Chance of winning: ' +
              Number(this.data.chance).toFixed(2).replace(/0$/, '') +
              ', Amount multiplier: ' +
              this.data.multiplier
      }
    },
    mounted() {
      this.refresh()
    },
    beforeUnmount() {
      clearTimeout(timer)
    },
    methods: {
      again() {
        return request({
          action: 'navigation.replace',
          path: '/ext/satroll/' + id
        })
      },
      async refresh() {
        if (this.busy) return
        this.busy = true
        clearTimeout(timer)
        try {
          this.data = bet
            ? await call('/result/' + id + '/' + bet, 'POST', {
                receipt: context.query.receipt
              })
            : await call('/display/' + id)
          this.message = {
            waiting: 'Waiting for payment',
            expired: 'Invoice expired.',
            paid: 'Winnings spent.',
            lost: 'You lost.',
            pending: 'Withdrawal pending.',
            reserved: 'Withdrawal awaiting review. Do not retry.'
          }[this.data.state]
          if (['waiting', 'pending', 'won'].includes(this.data.state))
            timer = setTimeout(() => this.refresh(), 3000)
        } catch (e) {
          this.message = e.message
        } finally {
          this.busy = false
        }
      }
    }
  }
}
async function start() {
  const context = await request({action: 'context'})
  const app = Vue.createApp(context.public ? publicPage(context) : admin)
  app.use(Quasar, {plugins: {Notify: Quasar.Notify, Dialog: Quasar.Dialog}})
  app.component('qrcode-vue', QrcodeVue.default)
  app.component('lnurl-code', code)
  app.component('lnurl-help', {render: helpView, methods: {open}})
  app.config.errorHandler = error
  await followTheme()
  app.mount('#satroll')
}
start().catch(e => {
  document.querySelector('#satroll').textContent = e.message
})
