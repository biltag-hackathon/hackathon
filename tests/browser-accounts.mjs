import { chromium } from "playwright";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { client } from "./local-accounts.mjs";
const mobile = process.env.IOS_DEVICE;
const id = randomUUID().slice(0, 8);
const password = "Test" + id;
const email = (role) => role + id + "@example.com";
const browser = await chromium.launch({
  channel: process.env.CHROME_CHANNEL || "chrome",
});
const tap = (p, name) => p.getByRole("button", { name, exact: true }).click();
const see = (p, text) => p.getByText(text, { exact: true }).first().waitFor();
async function account(role, display_name, width, context) {
  const address = context ? randomUUID() + "@example.com" : email(role);
  const db = client();
  const { data, error } = await db.auth.signUp({
    email: address,
    password,
    options: { data: { role, display_name } },
  });
  assert.ifError(error);
  const page = context ? await context.newPage() : await browser.newPage();
  await page.setViewportSize({ width, height: 860 });
  page.setDefaultTimeout(9000);
  const rpc = async (fn, args = {}) => {
    const result = await db.rpc(fn, { expected_user: data.user.id, ...args });
    assert.ifError(result.error);
    return result.data;
  };
  async function login() {
    await page.goto("http://127.0.0.1:3100");
    await tap(page, "Giriş yap");
    await page.getByLabel("E-posta").fill(address);
    await page.getByLabel("Şifre", { exact: true }).fill(password);
    await page.locator("form button.submit").click();
    await see(
      page,
      role === "teacher" ? "Oluşturduğum dersler" : "Atanan dersler",
    );
  }
  return { page, rpc, login };
}
function ios(role, flow = "tests/ios-courses.yaml") {
  console.log("iOS", role);
  execFileSync(
    "maestro",
    [
      "--device",
      mobile,
      "test",
      "-e",
      "ROLE=" + role,
      "-e",
      "EMAIL=" + email(role),
      "-e",
      "PASSWORD=" + password,
      flow,
    ],
    { stdio: "inherit", timeout: 170000 },
  );
}
export { account, ios, mobile, browser, tap, see };
