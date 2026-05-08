// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { url } from 'inspector';

test('ValidateLogin', async ({ page }) => {
  await page.goto('https://eventhub.rahulshettyacademy.com');
  const useremail=page.locator('#email');
  const password=page.locator('#password');
  const SignIn = page.locator('#login-btn');
  //await useremail.fill('mukeshkandpal7@gmail.com');
  //await password.fill('Mackandy@123');
  await page.getByPlaceholder("you@email.com").fill('mukeshkandpal7@gmail.com');
  await page.getByLabel("Password").fill('Mackandy@123');
  await SignIn.click();

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle('EventHub — Discover & Book Events');
  await expect(page.getByRole("link",{name: 'Browse Events →'})).toBeVisible();
});

test.only('CreateEvent', async ({ page }) => {
  //Step1
  const baseurl='https://eventhub.rahulshettyacademy.com';
  await page.goto(`${baseurl}`);
  const useremail=page.locator('#email');
  const password=page.locator('#password');
  const SignIn = page.locator('#login-btn');
  await page.getByPlaceholder("you@email.com").fill('mukeshkandpal7@gmail.com');
  await page.getByLabel("Password").fill('Mackandy@123');
  await SignIn.click();
  await expect(page).toHaveTitle('EventHub — Discover & Book Events');
  await expect(page.getByRole("link",{name: 'Browse Events →'})).toBeVisible();

  //Step2
  await page.getByRole("button",{name:'Admin'}).click();
  await page.locator('.absolute a').nth(0).click();
  const EventTitle= `Test Event ${Date.now()}`;
  await page.locator('#event-title-input').fill(EventTitle);
  await page.locator('#admin-event-form textarea').fill('New test Event');
  await page.getByLabel("City").fill('Delhi');
  await page.getByLabel("Venue").fill('Ambience');
  function futureDateValue()
  {
    const date=new Date();
    date.setDate(date.getDate()+1);
    return date.toISOString().slice(0,16);
  }
  const futureDate=futureDateValue();
  await page.getByLabel('Event Date & Time').fill(futureDate);
  await page.getByLabel('Price ($)').fill('100');
  await page.getByLabel('Total Seats').fill('50');
  await page.locator('#add-event-btn').click();
  await expect(page.getByText('Event created!')).toBeVisible();
  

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
  await expect(page).toHaveURL(`${baseurl}/bookings`);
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
  

});

