// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { url } from 'inspector';
const {POManager}=require("./PageObjects/POManager");
const dataset=JSON.parse(JSON.stringify(require("./utils/TestData.json")));

test('ValidateLogin', async ({ page }) => {
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  await loginPage.ValidateLogin(dataset.username,dataset.password);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('EventHub — Discover & Book Events');
  await expect(page.getByRole("link",{name: 'Browse Events →'})).toBeVisible();
});


