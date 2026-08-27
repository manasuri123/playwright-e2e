import { test, expect} from '@playwright/test';
test("should load home page with correct title", async ({ page }) => {
  //go to home page
  await page.goto("https://katalon-demo-cura.herokuapp.com/");
//Assert if title is correct
  await expect(page).toHaveTitle("CURA Healthcare Service");
  //3. Assert if the header text is correct
  
});