import { test, expect } from '@playwright/test';
test('listing facts and independent reservation paths', async ({page}) => {
  await page.goto('/');
  await expect(page.locator('h1')).toContainText('private holiday home');
  await expect(page.locator('#facilities')).toContainText('Washing machine');
  await expect(page.locator('#facilities')).toContainText('No parties involving alcohol');
  await expect(page.locator('#facilities')).toContainText('Private celebrations by prior arrangement');
  await expect(page.locator('#home')).toContainText('Flexible');
  await expect(page.locator('#booking-enquiry select[name=guests] option')).toHaveCount(11);
  await expect(page.locator('#facilities')).toContainText('internet access is unavailable');
  await expect(page.locator('#facilities')).toContainText('No private car parking');
  await expect(page.locator('#nearby')).toContainText('Wellawatte Beach');
  await page.locator('#nearby summary').filter({hasText:'Colombo attractions'}).click();
  await expect(page.locator('#nearby').getByText('Galle Face Green')).toBeVisible();
  await expect(page.locator('#booking-enquiry a[href="https://www.booking.com/hotel/lk/sk-short-stays.en-gb.html"]')).toBeVisible();
});
