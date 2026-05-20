// @ts-check
import { test, expect } from '@playwright/test';
import { TIMEOUT } from 'dns';
import { url } from 'inspector';
import { MyBookingsPage } from './PageObjects/MyBookingsPage';
const {POManager}=require("./PageObjects/POManager");
const dataset=JSON.parse(JSON.stringify(require("./utils/TestData.json")));

// @ts-ignore
let webcontext;
// @ts-ignore
let SeatsAvailable;
// @ts-ignore
let SeatsBeforeBooking;
// @ts-ignore
let BookingRef;
const EventTitle= `Test Event ${Date.now()}`;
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
  await manageEventPage.createEvent(EventTitle);
  await expect(page.getByText('Event created!')).toBeVisible();

});

test('ValidateEventOnEventsPage', async()=>
{
  //Step3
  // @ts-ignore
  const page=await webcontext.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  const eventPage=poManager.getEventsPage();
  await eventPage.navigateToEventsPage();
  await expect(eventPage.eventCards.filter({hasText: EventTitle})).toBeVisible();
  SeatsAvailable=await eventPage.eventCards.filter({hasText: EventTitle}).locator('span.text-xs').last().textContent();
  SeatsBeforeBooking = Number(SeatsAvailable?.split(" ")[0]);
  await eventPage.clickBookNow(EventTitle);
  await expect(page.locator('#ticket-count')).toContainText('1');

});

test('ValidateBookingEvent', async()=>
{
  // @ts-ignore
  const page=await webcontext.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  const eventPage=poManager.getEventsPage();
  await eventPage.navigateToEventsPage();
  await eventPage.clickBookNow(EventTitle);
  const BookTicketsPage=poManager.getBookTicketsPage();
  await BookTicketsPage.fillDetailsAndBookTickets();
  await expect(eventPage.bookingReferenceNumber).toBeVisible();
  BookingRef= await eventPage.bookingReferenceNumber.innerText();

});

test('ValidateMyBookings', async()=>
{
  // @ts-ignore
  const page=await webcontext.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  const myBookingsPage=poManager.getMyBookingsPage();
  await myBookingsPage.navigateToMyBookingsPage();
  await expect(page).toHaveURL(`${dataset.baseurl}/bookings`);
  // @ts-ignore
  await myBookingsPage.bookingCards.first().waitFor();
  // @ts-ignore
  await expect(myBookingsPage.bookingCards.first()).toBeVisible();
  // @ts-ignore
  await expect(myBookingsPage.bookingCards.filter({hasText: EventTitle}).locator('.booking-ref')).toContainText(BookingRef);
  // @ts-ignore
  await expect(myBookingsPage.bookingCards.filter({hasText: EventTitle})).toBeVisible();
  // @ts-ignore
  await expect(myBookingsPage.bookingCards.filter({hasText: EventTitle}).locator('.text-base')).toContainText(EventTitle);

});

test('ValidateSeatsAfterBooking', async()=>
{
  // @ts-ignore
  const page=await webcontext.newPage();
  const poManager=new POManager(page);
  const loginPage=poManager.getLoginPage();
  await loginPage.Invokebrowser(dataset.baseurl);
  const eventPage=poManager.getEventsPage();
  await eventPage.navigateToEventsPage();
  await expect(eventPage.eventCards.first()).toBeVisible();
  await expect(eventPage.eventCards.filter({hasText: EventTitle})).toBeVisible();
  const NewSeatsAvailable=await eventPage.eventCards.filter({hasText: EventTitle}).locator('span.text-xs').last()
  // @ts-ignore
  await expect(NewSeatsAvailable).not.toHaveText(SeatsAvailable, {timeout:1000});
  const updatedSeats=await NewSeatsAvailable.innerText();
  const SeatsAfterBooking = Number(updatedSeats?.split(" ")[0]);
  // @ts-ignore
  expect(SeatsAfterBooking).toEqual(SeatsBeforeBooking-1);

});

