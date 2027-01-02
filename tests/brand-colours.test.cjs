const { test } = require('node:test')
const assert = require('node:assert/strict')
const path = require('node:path')
const sass = require('sass')
const postcss = require('postcss')
const roles = require('../palette/roles.json')
const sources = require('../palette/sources.json')

const light = '#EF3E42'
const dark = '#EC1616'
const magenta = '#E14CA3'
const red = 'var(--cds-croucher-red, #EF3E42)'

function compile(source) {
  const { css } = sass.compileString(source, {
    loadPaths: [path.resolve(__dirname, '..')],
    logger: sass.Logger.silent
  })
  return postcss.parse(css)
}

function check(css, selector, property, expected) {
  const actual = []
  css.walkDecls(property, decl => {
    if (decl.parent.selectors.includes(selector)) actual.push(decl.value)
  })
  assert.deepEqual([...new Set(actual)], [expected], selector + ' ' + property)
}

test('CDS distinguishes Foundation red, Science Week red and its primary accent', () => {
  for (const [token, expected] of [
    [roles.light['accent/01-croucher-red'], light],
    [roles.dark['accent/01-croucher-red'], dark],
    [roles.csw.red, dark],
    [roles.csw.magenta, magenta]
  ]) assert.equal(sources[token].value, expected, token)
})

test('standalone Sass entry points expose the seal colour', () => {
  for (const entry of ['definitions', '_croucher/constants', '_croucher/fonts']) {
    check(compile(`$font-path: "/fonts/"; @import "${entry}"; .probe {color: $croucher-red}`), '.probe', 'color', light)
  }
})

for (const csw of [false, true]) {
  test((csw ? 'Science Week' : 'Foundation') + ' compiled brand colours', () => {
    // Both sites import fonts before main. Bookings reimports the colour definitions.
    const css = compile(`
      $cds-csw-site: ${csw};
      $font-path: "/fonts/";
      @import "_croucher/fonts";
      @import "main";
      ${csw ? '@import "_croucher/my-bookings";' : ''}
      .probe {color: $croucher-red}
    `)
    const accent = csw ? magenta : red
    check(css, '.probe', 'color', light)
    check(css, '.text-subtitle::before', 'background-color', accent)
    check(css, '.text-title.text-title-redline::before', 'background-color', accent)
    check(css, '.croucher-tab-container .tab-item.active', 'border-bottom', '3px solid ' + accent)
    check(css, '.pagination_next:hover', 'background-color', accent)
    check(css, '.croucher-standard-btn.red', 'background-color', csw ? dark : red)
    check(css, '.croucher-footer', 'background-color', light)
    check(css, '.croucher-footer .container .footer-link-container .socials .fill-red', 'fill', light)
    if (!csw) {
      check(css, ':root', '--cds-croucher-red', light)
      check(css, '.light', '--cds-croucher-red', light)
      check(css, '.dark', '--cds-croucher-red', dark)
      check(css, '.calendar_container .month_event', 'background-color', red)
      check(css, '.calendar_container .year_month_title', 'color', red)
    }
    for (const [mode, value] of [['', light], ['dark', dark], ['csw', magenta], ['csw-light', magenta]]) {
      const selector = '[data-outlined]' + (mode ? '[data-outlined=' + mode + ']' : '')
      check(css, selector, '--button-fill', value)
    }

    // The table status is a separate semantic treatment, not a brand accent.
    css.walkDecls(decl => {
      if (decl.parent.selector === '.croucher-standard-table td .table-value .status-red' &&
          decl.prop === 'color' && decl.value.toUpperCase() === '#EE3A43') return
      assert.doesNotMatch(decl.value, /#(?:ee3a43|ed1c24)\b|rgba?\(\s*(?:238[, ]+58[, ]+67|237[, ]+28[, ]+36)\b/i,
        decl.parent.selector + ' ' + decl.toString())
    })
  })
}
