import { test } from "node:test";
import assert from "node:assert/strict";
import { getPublicShareUrl, getWhatsAppShareUrl } from "../lib/page-sharing.ts";

const origin = "https://www.onenesstransport.com";

test("public website pages share canonical production URLs", () => {
  for (const path of ["/", "/about", "/contact", "/services", "/broker-setup", "/blog", "/tools", "/service-area", "/diesel-prices"]) {
    assert.equal(getPublicShareUrl(path), path === "/" ? origin : origin + path);
  }
});
test("existing and future blog posts and tools are covered", () => {
  for (const path of ["/blog/fmcsa-broker-transparency-proposed-rule", "/blog/new-trucking-guide", "/tools/trucking-trip-profit-calculator", "/tools/new-calculator"]) {
    assert.equal(getPublicShareUrl(path), origin + path);
    assert.equal(getPublicShareUrl(path + "/"), origin + path);
  }
});
test("private routes, query strings, fragments and external URLs are never shared", () => {
  for (const input of [null, "", "/studio", "/studio/structure", "/api/contact", "/login", "/blog/post?token=secret", "/tools/example#expenses", "https://example.com/", "//example.com", "/blog/%2Fsecret", "/blog/../studio"]) {
    assert.equal(getPublicShareUrl(input), null);
  }
});
test("WhatsApp receives the correctly encoded public page URL", () => {
  const url = origin + "/blog/example";
  const share = new URL(getWhatsAppShareUrl(url));
  assert.equal(share.origin, "https://wa.me");
  assert.equal(share.searchParams.get("text"), url);
});
