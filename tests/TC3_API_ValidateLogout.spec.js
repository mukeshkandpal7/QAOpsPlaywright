// @ts-check
import { test, expect, request} from '@playwright/test';
import { TIMEOUT } from 'dns';
import { url } from 'inspector';
import { POManager } from './PageObjects/POManager';
const {APIutils}=require('./utils/APIutils');

let response={token: ""};
const loginPayLoad={userEmail: "mukeshkandpal7@gmail.com", userPassword: "Mackandy@123"};
test.beforeAll(async()=>
{
  const apiContext= await request.newContext();
  const apiutils = new APIutils(apiContext,loginPayLoad);
  response.token=await apiutils.getToken();
  
});

test('ValidateLogout', async ({ page }) => {
  await page.addInitScript(value=> {
    window.localStorage.setItem('token', value);
  },response.token);
  await page.goto('https://rahulshettyacademy.com/client');
  await expect(page).toHaveTitle("Let's Shop");
  const poManager=new POManager(page);
  const homePage=poManager.getHomePage();
  homePage.ValidateLogout();
  await expect(page.locator('#login')).toBeVisible();
});
