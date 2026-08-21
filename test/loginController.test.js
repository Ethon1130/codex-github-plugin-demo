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

const failAuth = async () => ({ ok: false, status: 401, message: "账号或密码不正确" });

test("failed login shows the API error and re-enables the button", async () => {
  const controller = new LoginController({ authenticate: failAuth });
  const result = await controller.submit("ghost", "wrong-password");
  assert.equal(result.ok, false);
  assert.equal(controller.state.submitting, false);
  assert.equal(controller.state.error, "账号或密码不正确");
});

test("failed login keeps the entered values", async () => {
  const controller = new LoginController({ authenticate: failAuth });
  await controller.submit("ghost", "wrong-password");
  assert.deepEqual(controller.state.values, { username: "ghost", password: "wrong-password" });
});
