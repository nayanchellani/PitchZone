const test = require('node:test');
const assert = require('node:assert/strict');
const { requireInvestor, requireEntrepreneur, requireAdmin } = require('../middleware/auth');

for (const [role, guard] of Object.entries({
  investor: requireInvestor, entrepreneur: requireEntrepreneur, admin: requireAdmin,
})) {
  test(`only a signed-in ${role} passes the ${role} guard`, () => {
    for (const supplied of [null, 'admin', 'investor', 'entrepreneur']) {
      const req = { user: supplied && { role: supplied } };
      const res = { status(code) { this.code = code; return this; }, json() {} };
      let calls = 0;
      guard(req, res, () => { calls++; });
      assert.equal(calls, supplied === role ? 1 : 0);
      assert.equal(res.code, supplied === role ? undefined : 403);
    }
  });
}
