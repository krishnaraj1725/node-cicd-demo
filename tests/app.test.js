const test = require("node:test");
const assert = require("node:assert");
const { getMessage } = require("../app");

test("Application message test", () => {
    assert.strictEqual(
        getMessage(),
        "Hello! CI/CD Pipeline is working!"
    );
});