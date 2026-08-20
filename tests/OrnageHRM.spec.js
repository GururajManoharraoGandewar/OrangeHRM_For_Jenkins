import {test, chromium} from '@playwright/test';

test("Login Page", async()=>{

  test.setTimeout(1000*100);

  const browser = await chromium.launch({headless : false});

  const apiContext = await browser.newContext();

  const page = await apiContext.newPage();

  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  await page.getByPlaceholder("Username").fill("Admin");

  await page.getByPlaceholder("password").fill("admin123");

  await page.getByRole('button').click();

  await page.waitForTimeout(4000);


});