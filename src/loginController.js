// Login form state controller for the demo /login page.
// Keeps the entered values, tracks the submit state and surfaces
// the error message returned by the auth API.

export class LoginController {
  constructor({ authenticate }) {
    if (typeof authenticate !== "function") {
      throw new TypeError("authenticate must be a function");
    }
    this.authenticate = authenticate;
    this.state = {
      submitting: false,
      error: null,
      values: { username: "", password: "" },
    };
  }

  async submit(username, password) {
    this.state.submitting = true;
    this.state.error = null;
    this.state.values = { username, password };

    const result = await this.authenticate(username, password);
    if (result.ok) {
      this.state.submitting = false;
      return { ok: true };
    }

    // NOTE: failed logins currently leave the form in the submitting
    // state and drop the API error message (tracked in issue #1).
    return { ok: false };
  }
}
