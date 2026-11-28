require('./register-ts.cjs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');

test('footer links to the 3D walkthrough service before the legal links', () => {
  const { default: LegalFooter, WALKTHROUGH_HREF } = require('../src/components/LegalFooter.tsx');
  assert.equal(WALKTHROUGH_HREF, '/spot/mailbox');
  const html = renderToStaticMarkup(React.createElement(LegalFooter));
  assert.match(
    html,
    /<a [^>]*href="\/spot\/mailbox"[^>]*>Order a 3D walkthrough of your business<\/a>/,
  );
  assert.match(html, /<a [^>]*href="\/impressum"[^>]*>Impressum<\/a>/);
  assert.match(html, /<a [^>]*href="\/datenschutz"[^>]*>Datenschutz<\/a>/);
  assert.ok(html.indexOf('/spot/mailbox') < html.indexOf('/impressum'));
});
