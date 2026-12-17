
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("src/index.html", "utf8");

test("Homepage must contain EventHub title", () => {
    assert.match(html, /EventHub/);
});

test("Homepage must contain events section", () => {
    assert.match(html, /id="events"/);
});

test("Homepage must contain registration form", () => {
    assert.match(html, /id="registration-form"/);
});

test("Homepage must contain event cards", () => {
    assert.match(html, /AI &amp; Innovation Conference|AI & Innovation Conference/);
});

test("Intentional failure demonstration", () => {
    assert.equal(1, 2);
});
