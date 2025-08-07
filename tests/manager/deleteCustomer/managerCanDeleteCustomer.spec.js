import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';
import { BankHomePage } from '../../../src/pages//BankHomePage';

let fullName;

test.beforeEach(async ({ page }) => {

  const customerPage = new AddCustomerPage (page);
  const managerMainPage = new BankManagerMainPage (page);
  const listPage = new CustomersListPage (page);
  const accountPage = new OpenAccountPage (page);
  const homePage = new BankHomePage (page);
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();
  fullName = `${firstName} ${lastName} ${postCode}`;

await customerPage.open();
await customerPage.firstNameFieldFill(firstName);
await customerPage.lastNameFieldFill(lastName);
await customerPage.postCodeFieldFill(postCode);
await customerPage.AddCustomerButtonClick();

});

test('Assert manager can delete customer', async ({ page }) => {
  const customerPage = new AddCustomerPage (page);
  const managerMainPage = new BankManagerMainPage (page);
  const listPage = new CustomersListPage (page);
  const accountPage = new OpenAccountPage (page);
  const homePage = new BankHomePage (page);
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();

  await listPage.open();
  const deleteButtonLast = page.getByRole('row', { name: fullName }).getByRole('button').last();
  await deleteButtonLast.click();
  await expect(deleteButtonLast).not.toBeVisible();
  await page.reload();
  await expect(deleteButtonLast).not.toBeVisible();

});
