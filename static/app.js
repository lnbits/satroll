const adminView = (()=>{
const { createTextVNode: _createTextVNode, resolveComponent: _resolveComponent, withCtx: _withCtx, createVNode: _createVNode, createElementVNode: _createElementVNode, toDisplayString: _toDisplayString, renderList: _renderList, Fragment: _Fragment, openBlock: _openBlock, createElementBlock: _createElementBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md" }
const _hoisted_2 = { class: "col-12 col-md-7 q-gutter-y-md" }
const _hoisted_3 = { class: "col-12 col-md-5 q-gutter-y-md" }
const _hoisted_4 = { class: "q-gutter-md" }
const _hoisted_5 = { class: "row" }
const _hoisted_6 = { class: "col" }
const _hoisted_7 = { class: "col" }
const _hoisted_8 = ["textContent"]
const _hoisted_9 = ["textContent"]
const _hoisted_10 = { class: "row" }
const _hoisted_11 = { class: "col-12" }
const _hoisted_12 = { class: "row q-mt-lg" }
const _hoisted_13 = { class: "break" }
const _hoisted_14 = { class: "row q-mt-lg q-gutter-sm" }

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_th = _resolveComponent("q-th")
  const _component_q_tr = _resolveComponent("q-tr")
  const _component_q_td = _resolveComponent("q-td")
  const _component_q_table = _resolveComponent("q-table")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")
  const _component_lnurl_help = _resolveComponent("lnurl-help")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_select = _resolveComponent("q-select")
  const _component_q_input = _resolveComponent("q-input")
  const _component_q_badge = _resolveComponent("q-badge")
  const _component_q_slider = _resolveComponent("q-slider")
  const _component_center = _resolveComponent("center")
  const _component_q_checkbox = _resolveComponent("q-checkbox")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _component_lnurl_code = _resolveComponent("lnurl-code")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createElementVNode("div", _hoisted_2, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _createVNode(_component_q_btn, {
                unelevated: "",
                color: "primary",
                onClick: $event => (_ctx.newLink())
              }, {
                default: _withCtx(() => [...(_cache[0] || (_cache[0] = [
                  _createTextVNode("New satsdice", -1 /* CACHED */)
                ]))]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      }),
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _cache[7] || (_cache[7] = _createElementVNode("div", { class: "row items-center no-wrap q-mb-md" }, [
                _createElementVNode("div", { class: "col" }, [
                  _createElementVNode("h5", { class: "text-subtitle1 q-my-none" }, "satsdices")
                ])
              ], -1 /* CACHED */)),
              _createVNode(_component_q_table, {
                dense: "",
                flat: "",
                rows: _ctx.payLinks,
                loading: _ctx.loading,
                "row-key": "id",
                pagination: _ctx.payLinksTable.pagination,
                "onUpdate:pagination": $event => ((_ctx.payLinksTable.pagination) = $event)
              }, {
                header: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_th, { class: "actions" }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                          _createTextVNode("Title", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                          _createTextVNode("Min bet", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                          _createTextVNode("Max bet", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                          _createTextVNode("Multiplier", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[5] || (_cache[5] = [
                          _createTextVNode("Haircut", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      }),
                      _createVNode(_component_q_th, {
                        "auto-width": "",
                        class: "text-left"
                      }, {
                        default: _withCtx(() => [...(_cache[6] || (_cache[6] = [
                          _createTextVNode("Chance", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["props"])
                ]),
                body: _withCtx((props) => [
                  _createVNode(_component_q_tr, { props: props }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_td, { class: "actions" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            unelevated: "",
                            dense: "",
                            size: "xs",
                            icon: "visibility",
                            "aria-label": "Show QR code",
                            color: (_ctx.$q.dark.isActive) ? 'grey-7' : 'grey-5',
                            onClick: $event => (_ctx.openQrCodeDialog(props.row.id))
                          }, null, 8 /* PROPS */, ["color", "onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, { "auto-width": "" }, {
                        default: _withCtx(() => [
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.openUpdateDialog(props.row.id)),
                            icon: "edit",
                            "aria-label": "Edit",
                            color: "light-blue"
                          }, null, 8 /* PROPS */, ["onClick"]),
                          _createVNode(_component_q_btn, {
                            flat: "",
                            dense: "",
                            size: "xs",
                            onClick: $event => (_ctx.deletePayLink(props.row.id)),
                            icon: "cancel",
                            "aria-label": "Delete",
                            color: "pink"
                          }, null, 8 /* PROPS */, ["onClick"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1024 /* DYNAMIC_SLOTS */),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.title)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.min_bet)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.max_bet)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString('*' + props.row.multiplier)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.haircut)
                      }, null, 8 /* PROPS */, ["textContent"]),
                      _createVNode(_component_q_td, {
                        "auto-width": "",
                        textContent: _toDisplayString(props.row.chance + '+')
                      }, null, 8 /* PROPS */, ["textContent"])
                    ]),
                    _: 2 /* DYNAMIC */
                  }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["props"])
                ]),
                _: 1 /* STABLE */
              }, 8 /* PROPS */, ["rows", "loading", "pagination", "onUpdate:pagination"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createElementVNode("div", _hoisted_3, [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [...(_cache[8] || (_cache[8] = [
              _createElementVNode("h6", { class: "text-subtitle1 q-my-none" }, "LNbits Sats Dice extension", -1 /* CACHED */)
            ]))]),
            _: 1 /* STABLE */
          }),
          _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
            default: _withCtx(() => [
              _createVNode(_component_q_separator),
              _createVNode(_component_q_list, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_expansion_item, {
                    group: "extras",
                    icon: "swap_vertical_circle",
                    label: "API info"
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_btn, {
                        flat: "",
                        label: "Swagger API",
                        onClick: $event => (_ctx.open('/docs#/satroll'))
                      }, null, 8 /* PROPS */, ["onClick"]),
                      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(_ctx.endpoints, (endpoint) => {
                        return (_openBlock(), _createBlock(_component_q_expansion_item, {
                          key: endpoint.method + endpoint.path,
                          group: "api",
                          dense: "",
                          "expand-separator": "",
                          label: endpoint.name
                        }, {
                          default: _withCtx(() => [
                            _createVNode(_component_q_card_section, null, {
                              default: _withCtx(() => [
                                _createElementVNode("code", null, _toDisplayString(endpoint.method) + " /api/v1/ext/satroll" + _toDisplayString(endpoint.path), 1 /* TEXT */),
                                _cache[9] || (_cache[9] = _createElementVNode("p", { class: "q-mt-sm" }, " Use the signed-in LNbits session or an account access token. ", -1 /* CACHED */)),
                                _createElementVNode("code", null, _toDisplayString(endpoint.body), 1 /* TEXT */)
                              ]),
                              _: 2 /* DYNAMIC */
                            }, 1024 /* DYNAMIC_SLOTS */)
                          ]),
                          _: 2 /* DYNAMIC */
                        }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["label"]))
                      }), 128 /* KEYED_FRAGMENT */))
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_separator),
                  _createVNode(_component_lnurl_help)
                ]),
                _: 1 /* STABLE */
              })
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.formDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.formDialog.show) = $event),
      position: "top",
      onHide: _ctx.closeFormDialog
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-lg q-pt-xl lnbits__dialog-card" }, {
          default: _withCtx(() => [
            _createElementVNode("div", _hoisted_4, [
              _createVNode(_component_q_select, {
                filled: "",
                dense: "",
                "emit-value": "",
                "map-options": "",
                modelValue: _ctx.formDialog.data.wallet,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.wallet) = $event),
                options: _ctx.wallets,
                label: "Wallet *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "options"]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.title,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.title) = $event),
                modelModifiers: { trim: true },
                type: "text",
                label: "Title *"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createElementVNode("div", _hoisted_5, [
                _createElementVNode("div", _hoisted_6, [
                  _createVNode(_component_q_input, {
                    class: "q-pr-xs",
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.min_bet,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.min_bet) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    label: "Min bet size (sats)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _createElementVNode("div", _hoisted_7, [
                  _createVNode(_component_q_input, {
                    class: "q-pl-xs",
                    filled: "",
                    dense: "",
                    modelValue: _ctx.formDialog.data.max_bet,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.max_bet) = $event),
                    modelModifiers: { number: true },
                    type: "number",
                    label: "Max bet size (sats)"
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              _createVNode(_component_q_input, {
                filled: "",
                dense: "",
                modelValue: _ctx.formDialog.data.haircut,
                "onUpdate:modelValue": $event => ((_ctx.formDialog.data.haircut) = $event),
                modelModifiers: { number: true },
                type: "number",
                label: "Haircut (chance of winning % to remove)"
              }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
              _createVNode(_component_center, null, {
                default: _withCtx(() => [
                  _createVNode(_component_q_badge, {
                    color: "secondary",
                    class: "q-mb-lg"
                  }, {
                    default: _withCtx(() => [
                      _cache[10] || (_cache[10] = _createTextVNode(" Multiplier: x", -1 /* CACHED */)),
                      _createElementVNode("span", {
                        textContent: _toDisplayString(_ctx.formDialog.data.multiplier)
                      }, null, 8 /* PROPS */, _hoisted_8),
                      _cache[11] || (_cache[11] = _createTextVNode(", Chance of winning: ", -1 /* CACHED */)),
                      _createElementVNode("span", {
                        textContent: _toDisplayString(_ctx.chanceValueCalc + '%')
                      }, null, 8 /* PROPS */, _hoisted_9)
                    ]),
                    _: 1 /* STABLE */
                  }),
                  _createVNode(_component_q_slider, {
                    class: "multiplier q-pt-lg",
                    modelValue: _ctx.formDialog.data.multiplier,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.multiplier) = $event),
                    min: 1.5,
                    max: 20,
                    step: 2,
                    label: "",
                    "label-always": "",
                    color: "primary",
                    markers: "",
                    snap: ""
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ]),
                _: 1 /* STABLE */
              }),
              _cache[15] || (_cache[15] = _createElementVNode("h5", { class: "text-caption q-mt-sm q-mb-none" }, " LUD-11: Disposable and storeable payRequests. ", -1 /* CACHED */)),
              _createElementVNode("div", _hoisted_10, [
                _createElementVNode("div", _hoisted_11, [
                  _createVNode(_component_q_checkbox, {
                    dense: "",
                    "toggle-indeterminate": false,
                    modelValue: _ctx.formDialog.data.disposable,
                    "onUpdate:modelValue": $event => ((_ctx.formDialog.data.disposable) = $event),
                    label: "If enabled, the LNURL will not be stored (default)."
                  }, null, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
                ])
              ]),
              _createElementVNode("div", _hoisted_12, [
                (_ctx.formDialog.data.id)
                  ? (_openBlock(), _createBlock(_component_q_btn, {
                      key: 0,
                      unelevated: "",
                      color: "primary",
                      type: "button",
                      loading: _ctx.saving,
                      onClick: _ctx.sendFormData
                    }, {
                      default: _withCtx(() => [...(_cache[12] || (_cache[12] = [
                        _createTextVNode("Update flip link", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["loading", "onClick"]))
                  : (_openBlock(), _createBlock(_component_q_btn, {
                      key: 1,
                      unelevated: "",
                      color: "primary",
                      disable:
                _ctx.formDialog.data.wallet == null ||
                _ctx.formDialog.data.title == null || _ctx.formDialog.data.min_bet < 1 || _ctx.formDialog.data.max_bet < _ctx.formDialog.data.min_bet,
                      type: "button",
                      loading: _ctx.saving,
                      onClick: _ctx.sendFormData
                    }, {
                      default: _withCtx(() => [...(_cache[13] || (_cache[13] = [
                        _createTextVNode("Create satsdice", -1 /* CACHED */)
                      ]))]),
                      _: 1 /* STABLE */
                    }, 8 /* PROPS */, ["disable", "loading", "onClick"])),
                _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                  flat: "",
                  color: "grey",
                  class: "q-ml-auto"
                }, {
                  default: _withCtx(() => [...(_cache[14] || (_cache[14] = [
                    _createTextVNode("Cancel", -1 /* CACHED */)
                  ]))]),
                  _: 1 /* STABLE */
                })), [
                  [_directive_close_popup]
                ])
              ])
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue", "onHide"]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.qrCodeDialog.show,
      "onUpdate:modelValue": $event => ((_ctx.qrCodeDialog.show) = $event),
      position: "top"
    }, {
      default: _withCtx(() => [
        (_ctx.qrCodeDialog.data)
          ? (_openBlock(), _createBlock(_component_q_card, {
              key: 0,
              class: "q-pa-lg lnbits__dialog-card"
            }, {
              default: _withCtx(() => [
                _createVNode(_component_lnurl_code, {
                  url: _ctx.activeUrl,
                  title: _ctx.qrCodeDialog.data.title,
                  onChange: v => _ctx.lnurl = v
                }, null, 8 /* PROPS */, ["url", "title", "onChange"]),
                _createElementVNode("p", _hoisted_13, [
                  _cache[16] || (_cache[16] = _createElementVNode("strong", null, "ID", -1 /* CACHED */)),
                  _createTextVNode(" " + _toDisplayString(_ctx.qrCodeDialog.data.id), 1 /* TEXT */),
                  _cache[17] || (_cache[17] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[18] || (_cache[18] = _createElementVNode("strong", null, "Amount", -1 /* CACHED */)),
                  _createTextVNode(" " + _toDisplayString(_ctx.qrCodeDialog.data.min_bet) + " – " + _toDisplayString(_ctx.qrCodeDialog.data.max_bet) + " sat", 1 /* TEXT */),
                  _cache[19] || (_cache[19] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[20] || (_cache[20] = _createElementVNode("strong", null, "Accepts comments", -1 /* CACHED */)),
                  _cache[21] || (_cache[21] = _createTextVNode(" no", -1 /* CACHED */)),
                  _cache[22] || (_cache[22] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[23] || (_cache[23] = _createElementVNode("strong", null, "Dispatches webhook to", -1 /* CACHED */)),
                  _cache[24] || (_cache[24] = _createTextVNode(" nowhere", -1 /* CACHED */)),
                  _cache[25] || (_cache[25] = _createElementVNode("br", null, null, -1 /* CACHED */)),
                  _cache[26] || (_cache[26] = _createElementVNode("strong", null, "On success", -1 /* CACHED */)),
                  _cache[27] || (_cache[27] = _createTextVNode(" show result ", -1 /* CACHED */))
                ]),
                _createElementVNode("div", _hoisted_14, [
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    onClick: $event => (_ctx.copy(_ctx.lnurl)),
                    class: "q-ml-sm"
                  }, {
                    default: _withCtx(() => [...(_cache[28] || (_cache[28] = [
                      _createTextVNode("Copy Satsdice LNURL", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "link",
                    onClick: $event => (_ctx.copy(_ctx.shareUrl))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[29] || (_cache[29] = [
                          _createTextVNode("Copy shareable link", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "launch",
                    onClick: $event => (_ctx.open(_ctx.shareUrl))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[30] || (_cache[30] = [
                          _createTextVNode("Launch shareable link", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _createVNode(_component_q_btn, {
                    outline: "",
                    color: "grey",
                    icon: "print",
                    onClick: $event => (_ctx.print(_ctx.lnurl, _ctx.qrCodeDialog.data.title))
                  }, {
                    default: _withCtx(() => [
                      _createVNode(_component_q_tooltip, null, {
                        default: _withCtx(() => [...(_cache[31] || (_cache[31] = [
                          _createTextVNode("Print Satsdice", -1 /* CACHED */)
                        ]))]),
                        _: 1 /* STABLE */
                      })
                    ]),
                    _: 1 /* STABLE */
                  }, 8 /* PROPS */, ["onClick"]),
                  _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
                    flat: "",
                    color: "grey",
                    class: "q-ml-auto"
                  }, {
                    default: _withCtx(() => [...(_cache[32] || (_cache[32] = [
                      _createTextVNode("Close", -1 /* CACHED */)
                    ]))]),
                    _: 1 /* STABLE */
                  })), [
                    [_directive_close_popup]
                  ])
                ])
              ]),
              _: 1 /* STABLE */
            }))
          : _createCommentVNode("v-if", true)
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
const publicView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, toDisplayString: _toDisplayString, openBlock: _openBlock, createElementBlock: _createElementBlock, createCommentVNode: _createCommentVNode, createElementVNode: _createElementVNode, Fragment: _Fragment, createBlock: _createBlock, withModifiers: _withModifiers, createTextVNode: _createTextVNode } = Vue

const _hoisted_1 = { class: "row q-col-gutter-md justify-center" }
const _hoisted_2 = { class: "col-12 col-sm-6 col-md-5 col-lg-4" }
const _hoisted_3 = {
  key: 0,
  class: "text-subtitle1 q-mb-sm q-mt-none"
}
const _hoisted_4 = { class: "col-12 col-sm-6 col-md-5 col-lg-4 q-gutter-y-md" }
const _hoisted_5 = { class: "text-subtitle1 q-mb-sm q-mt-none" }
const _hoisted_6 = {
  key: 1,
  class: "col-12 col-md-7 col-lg-6 q-gutter-y-md"
}
const _hoisted_7 = {
  key: 1,
  class: "q-my-none"
}
const _hoisted_8 = ["onClick"]
const _hoisted_9 = { key: 2 }
const _hoisted_10 = { key: 4 }

return function render(_ctx, _cache) {
  const _component_lnurl_code = _resolveComponent("lnurl-code")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_separator = _resolveComponent("q-separator")
  const _component_lnurl_help = _resolveComponent("lnurl-help")
  const _component_q_list = _resolveComponent("q-list")
  const _component_q_spinner = _resolveComponent("q-spinner")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_icon = _resolveComponent("q-icon")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    (_ctx.url)
      ? (_openBlock(), _createElementBlock(_Fragment, { key: 0 }, [
          _createElementVNode("div", _hoisted_2, [
            _createVNode(_component_q_card, { class: "q-pa-lg" }, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
                  default: _withCtx(() => [
                    _createVNode(_component_lnurl_code, {
                      url: _ctx.url,
                      prefix: _ctx.bet ? 'lnurlw' : 'lnurlp',
                      title: _ctx.bet ? 'Satsdice winnings!' : _ctx.data.title
                    }, null, 8 /* PROPS */, ["url", "prefix", "title"])
                  ]),
                  _: 1 /* STABLE */
                }),
                (_ctx.bet)
                  ? (_openBlock(), _createElementBlock("h2", _hoisted_3, _toDisplayString(_ctx.heading), 1 /* TEXT */))
                  : _createCommentVNode("v-if", true)
              ]),
              _: 1 /* STABLE */
            })
          ]),
          _createElementVNode("div", _hoisted_4, [
            _createVNode(_component_q_card, null, {
              default: _withCtx(() => [
                _createVNode(_component_q_card_section, null, {
                  default: _withCtx(() => [
                    _createElementVNode("h6", _hoisted_5, _toDisplayString(_ctx.heading), 1 /* TEXT */),
                    _cache[0] || (_cache[0] = _createElementVNode("p", { class: "q-my-none" }, " Use a LNURL compatible bitcoin wallet to play the satsdice. ", -1 /* CACHED */))
                  ]),
                  _: 1 /* STABLE */
                }),
                _createVNode(_component_q_card_section, { class: "q-pa-none" }, {
                  default: _withCtx(() => [
                    _createVNode(_component_q_separator),
                    _createVNode(_component_q_list, null, {
                      default: _withCtx(() => [
                        _createVNode(_component_lnurl_help)
                      ]),
                      _: 1 /* STABLE */
                    })
                  ]),
                  _: 1 /* STABLE */
                })
              ]),
              _: 1 /* STABLE */
            })
          ])
        ], 64 /* STABLE_FRAGMENT */))
      : (_openBlock(), _createElementBlock("div", _hoisted_6, [
          _createVNode(_component_q_card, { class: "q-pa-lg text-center" }, {
            default: _withCtx(() => [
              (!_ctx.message)
                ? (_openBlock(), _createBlock(_component_q_spinner, {
                    key: 0,
                    size: "xl"
                  }))
                : (_openBlock(), _createElementBlock("h5", _hoisted_7, [
                    _createTextVNode(_toDisplayString(_ctx.message) + " ", 1 /* TEXT */),
                    (_ctx.done)
                      ? (_openBlock(), _createElementBlock("a", {
                          key: 0,
                          href: "#",
                          class: "text-secondary",
                          onClick: _withModifiers(_ctx.again, ["prevent"])
                        }, "Play again?", 8 /* PROPS */, _hoisted_8))
                      : (_openBlock(), _createBlock(_component_q_btn, {
                          key: 1,
                          flat: "",
                          "no-caps": "",
                          class: "text-secondary",
                          onClick: _ctx.refresh
                        }, {
                          default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                            _createTextVNode("Refresh", -1 /* CACHED */)
                          ]))]),
                          _: 1 /* STABLE */
                        }, 8 /* PROPS */, ["onClick"]))
                  ])),
              (_ctx.done)
                ? (_openBlock(), _createElementBlock("br", _hoisted_9))
                : _createCommentVNode("v-if", true),
              (_ctx.done)
                ? (_openBlock(), _createBlock(_component_q_icon, {
                    key: 3,
                    name: "sentiment_dissatisfied",
                    class: "text-grey sad"
                  }))
                : _createCommentVNode("v-if", true),
              (_ctx.done)
                ? (_openBlock(), _createElementBlock("br", _hoisted_10))
                : _createCommentVNode("v-if", true)
            ]),
            _: 1 /* STABLE */
          })
        ]))
  ]))
}
})()
const helpView = (()=>{
const { createElementVNode: _createElementVNode, resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, openBlock: _openBlock, createBlock: _createBlock } = Vue

return function render(_ctx, _cache) {
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_card_section = _resolveComponent("q-card-section")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_expansion_item = _resolveComponent("q-expansion-item")

  return (_openBlock(), _createBlock(_component_q_expansion_item, {
    group: "extras",
    icon: "info",
    label: "Powered by LNURL"
  }, {
    default: _withCtx(() => [
      _createVNode(_component_q_card, null, {
        default: _withCtx(() => [
          _createVNode(_component_q_card_section, null, {
            default: _withCtx(() => [
              _cache[0] || (_cache[0] = _createElementVNode("p", null, [
                _createElementVNode("b", null, "Use HTTPS or Tor for public LNURLs.")
              ], -1 /* CACHED */)),
              _cache[1] || (_cache[1] = _createElementVNode("p", null, " Scan the QR code in a compatible wallet and choose a bet in whole sats. After payment, follow the private result link in your wallet. Keep this link secret. Anyone with it can claim a winning bet. ", -1 /* CACHED */)),
              _cache[2] || (_cache[2] = _createElementVNode("p", null, " The draw uses a whole number from 0 to 100 inclusive. A roll below the displayed chance wins. The prize is rounded down to a whole sat. ", -1 /* CACHED */)),
              _createVNode(_component_q_btn, {
                flat: "",
                dense: "",
                color: "secondary",
                label: "Awesome LNURL",
                onClick: $event => (_ctx.open('https://github.com/fiatjaf/awesome-lnurl'))
              }, null, 8 /* PROPS */, ["onClick"])
            ]),
            _: 1 /* STABLE */
          })
        ]),
        _: 1 /* STABLE */
      })
    ]),
    _: 1 /* STABLE */
  }))
}
})()
const codeView = (()=>{
const { resolveComponent: _resolveComponent, createVNode: _createVNode, withCtx: _withCtx, createElementVNode: _createElementVNode, openBlock: _openBlock, createBlock: _createBlock, createCommentVNode: _createCommentVNode, createTextVNode: _createTextVNode, resolveDirective: _resolveDirective, withDirectives: _withDirectives, createElementBlock: _createElementBlock } = Vue

const _hoisted_1 = { class: "qrcode_lnurl__wrapper" }
const _hoisted_2 = { class: "qrcode__outer" }
const _hoisted_3 = { class: "qrcode__wrapper" }
const _hoisted_4 = { class: "qrcode__buttons row q-gutter-x-sm items-center justify-end no-wrap full-width" }
const _hoisted_5 = ["src"]

return function render(_ctx, _cache) {
  const _component_q_tab = _resolveComponent("q-tab")
  const _component_q_tabs = _resolveComponent("q-tabs")
  const _component_qrcode_vue = _resolveComponent("qrcode-vue")
  const _component_q_btn = _resolveComponent("q-btn")
  const _component_q_tooltip = _resolveComponent("q-tooltip")
  const _component_q_card = _resolveComponent("q-card")
  const _component_q_dialog = _resolveComponent("q-dialog")
  const _directive_close_popup = _resolveDirective("close-popup")

  return (_openBlock(), _createElementBlock("div", _hoisted_1, [
    _createVNode(_component_q_tabs, {
      modelValue: _ctx.tab,
      "onUpdate:modelValue": $event => ((_ctx.tab) = $event),
      dense: "",
      class: "text-grey",
      "active-color": "primary",
      "indicator-color": "primary",
      align: "justify",
      "inline-label": ""
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_tab, {
          name: "bech32",
          icon: "qr_code",
          label: "bech32"
        }),
        _createVNode(_component_q_tab, {
          name: "lud17",
          icon: "link",
          label: "url (lud17)"
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"]),
    _createElementVNode("div", _hoisted_2, [
      _createElementVNode("div", _hoisted_3, [
        _createVNode(_component_qrcode_vue, {
          ref: "qr",
          "render-as": "svg",
          value: _ctx.payload,
          margin: 4,
          size: 450,
          level: "Q",
          class: "rounded-borders q-mb-sm code",
          onClick: $event => (_ctx.copy(_ctx.payload))
        }, null, 8 /* PROPS */, ["value", "onClick"]),
        _cache[0] || (_cache[0] = _createElementVNode("img", {
          class: "qrcode__image",
          src: "/ext-assets/satroll/assets/qr-logo.png",
          alt: ""
        }, null, -1 /* CACHED */))
      ]),
      _createElementVNode("div", _hoisted_4, [
        (_ctx.nfc)
          ? (_openBlock(), _createBlock(_component_q_btn, {
              key: 0,
              flat: "",
              dense: "",
              class: "text-grey",
              icon: "nfc",
              "aria-label": "Write NFC tag",
              onClick: _ctx.writeTag
            }, null, 8 /* PROPS */, ["onClick"]))
          : _createCommentVNode("v-if", true),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "print",
          "aria-label": "Print",
          onClick: $event => (_ctx.print(_ctx.payload,_ctx.title))
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[1] || (_cache[1] = [
                _createTextVNode("Print", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "download",
          "aria-label": "Save SVG",
          onClick: _ctx.saveImage
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[2] || (_cache[2] = [
                _createTextVNode("Save SVG", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"]),
        _createVNode(_component_q_btn, {
          flat: "",
          dense: "",
          class: "text-grey",
          icon: "content_copy",
          "aria-label": "Copy",
          onClick: $event => (_ctx.copy(_ctx.payload))
        }, {
          default: _withCtx(() => [
            _createVNode(_component_q_tooltip, null, {
              default: _withCtx(() => [...(_cache[3] || (_cache[3] = [
                _createTextVNode("Copy", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })
          ]),
          _: 1 /* STABLE */
        }, 8 /* PROPS */, ["onClick"])
      ])
    ]),
    _createVNode(_component_q_dialog, {
      modelValue: _ctx.preview,
      "onUpdate:modelValue": $event => ((_ctx.preview) = $event)
    }, {
      default: _withCtx(() => [
        _createVNode(_component_q_card, { class: "q-pa-md" }, {
          default: _withCtx(() => [
            _cache[5] || (_cache[5] = _createElementVNode("p", null, "Right-click or long-press the QR code to save the SVG image.", -1 /* CACHED */)),
            _createElementVNode("img", {
              class: "code",
              src: _ctx.image,
              alt: "LNURL QR code"
            }, null, 8 /* PROPS */, _hoisted_5),
            _withDirectives((_openBlock(), _createBlock(_component_q_btn, {
              flat: "",
              color: "primary"
            }, {
              default: _withCtx(() => [...(_cache[4] || (_cache[4] = [
                _createTextVNode("Close", -1 /* CACHED */)
              ]))]),
              _: 1 /* STABLE */
            })), [
              [_directive_close_popup]
            ])
          ]),
          _: 1 /* STABLE */
        })
      ]),
      _: 1 /* STABLE */
    }, 8 /* PROPS */, ["modelValue", "onUpdate:modelValue"])
  ]))
}
})()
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
