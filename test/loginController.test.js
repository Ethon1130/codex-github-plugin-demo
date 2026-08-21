import test from "node:test";
import assert from "node:assert/strict";
import { LoginController } from "../src/loginController.js";

const okAuth = async () => ({ ok: true, token: "demo-token" });

test("successful login clears the submitting state", async () => {
  const controller = new LoginController({ authenticate: okAuth });
  const result = await controller.submit("alice", "correct-password");
  assert.equal(result.ok, true);
  assert.equal(controller.state.submitting, false);
  assert.equal(controller.state.error, null);
});
