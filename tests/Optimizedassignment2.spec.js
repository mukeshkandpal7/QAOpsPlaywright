// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { url } from 'inspector';
const {POManager}=require("./PageObjects/POManager");
const dataset=JSON.parse(JSON.stringify(require("./utils/TestData.json")));

// @ts-ignore
let webcontext;
test.beforeAll(async ({browser})=>
{
  const context=await browser.newContext();
  const page= await context.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  await loginPage.ValidateLogin(dataset.username,dataset.password);
  await context.storageState({path: 'state.json'});
  webcontext=await browser.newContext({storageState: 'state.json'});
})

test('CreateEvent', async () => {

  // @ts-ignore
  const page=await webcontext.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  //await page.pause();

  //Step2
  const manageEventPage=poManager.getManageEvents();
  await manageEventPage.createEvent();
  await expect(page.getByText('Event created!')).toBeVisible();
  
/*
  //Step3
  await page.locator('#nav-events').click();
  const eventCards=page.locator('#event-card');
  await eventCards.nth(0).waitFor();
  await expect(eventCards.filter({hasText: EventTitle})).toBeVisible();
  const SeatsAvailable=await eventCards.filter({hasText: EventTitle}).locator('span.text-xs').last().textContent();
  console.log(SeatsAvailable);
  const SeatsBeforeBooking = Number(SeatsAvailable?.split(" ")[0]);
  console.log(SeatsBeforeBooking);

  //Step 4
  await eventCards.filter({hasText: EventTitle}).locator('[data-testid="book-now-btn"]').click();

  //Step5
  await expect(page.locator('#ticket-count')).toContainText('1');
  await page.getByLabel('Full Name').fill('Mukesh Kandpal');
  await page.locator('#customer-email').fill('mukeshkandpal7@gmail.com');
  await page.getByPlaceholder('+91 98765 43210').fill('1234567890');
  await page.locator('.confirm-booking-btn').click();

  //Step6
  await expect(page.locator('.booking-ref')).toBeVisible();
  const BookingRef= await page.locator('.booking-ref').innerText();
  console.log(BookingRef);

  //Step7
  await page.locator('#nav-bookings').click();
  await expect(page).toHaveURL(`${dataset.baseurl}/bookings`);
  await page.locator('#booking-card').first().waitFor();
  await expect(page.locator('#booking-card').first()).toBeVisible();
  const BookingCards=page.locator('#booking-card');
  await expect(BookingCards.filter({hasText: EventTitle}).locator('.booking-ref')).toContainText(BookingRef);
  await expect(BookingCards.filter({hasText: EventTitle})).toBeVisible();
  await expect(BookingCards.filter({hasText: EventTitle}).locator('.text-base')).toContainText(EventTitle);

  //Step8
  await page.locator('#nav-events').click();
  await eventCards.nth(0).waitFor();
  await expect(eventCards.first()).toBeVisible();
  await expect(eventCards.filter({hasText: EventTitle})).toBeVisible();
  await page.waitForTimeout(1000);
  const NewSeatsAvailable=await eventCards.filter({hasText: EventTitle}).locator('span.text-xs').last().innerText();
  console.log(NewSeatsAvailable);
  const SeatsAfterBooking = Number(NewSeatsAvailable?.split(" ")[0]);
  console.log(SeatsAfterBooking);
  expect(SeatsAfterBooking).toEqual(SeatsBeforeBooking-1);
  */

});

