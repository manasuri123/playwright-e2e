import { test, expect } from "@playwright/test";

test("test", async ({ page }) => {
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
  await page.getByRole("link", { name: "Make Appointment" }).click();
  await expect(page.getByText("Please login to make")).toBeVisible();

  await page.getByLabel("Username").fill("John Doe");

  await page.getByLabel("Password").fill("ThisIsNotAPassword");
  await page.getByRole("button", { name: "Login" }).click();
  await expect(
    page.getByRole("heading", { name: "Make Appointment" }),
  ).toBeVisible();
  await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();
  await page.getByRole("cell", { name: "26" }).nth(1).click();
  await page.getByRole("button", { name: "Book Appointment" }).click();
  await expect(
    page.getByRole("heading", { name: "Appointment Confirmation" }),
  ).toBeVisible();
});
