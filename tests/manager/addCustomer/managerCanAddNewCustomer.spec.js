import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

import { AddCustomerPage } from '../../../src/pages/manager/AddCustomerPage';
import { BankManagerMainPage } from '../../../src/pages/manager/BankManagerMainPage';
import { CustomersListPage } from '../../../src/pages/manager/CustomersListPage';
import { OpenAccountPage } from '../../../src/pages/manager/OpenAccountPage';




test('Assert manager can add new customer', async ({ page }) => {
  
  const customerPage = new AddCustomerPage (page);
  const managerMainPage = new BankManagerMainPage (page);
  const listPage = new CustomersListPage (page);
  const accountPage = new OpenAccountPage (page);
  const firstName = faker.person.firstName();
  const lastName = faker.person.lastName();
  const postCode = faker.location.zipCode();

await customerPage.open();


await customerPage.firstNameFieldFill(firstName);
await customerPage.lastNameFieldFill(lastName);
await customerPage.postCodeFieldFill(postCode);
await customerPage.AddCustomerButtonClick();
await page.reload();
await customerPage.customerButtonClick();
await listPage.waitForOpened();

await listPage.customerTableLastContain(firstName);
await listPage.customerTableLastContain(lastName);
await listPage.customerTableLastContain(postCode);

const fullName = `${firstName} ${lastName} ${postCode}`;
const accountNumberLast = page.getByRole('row', { name: fullName }).last().getByRole('cell').nth(3);


await expect(accountNumberLast).toBeEmpty();


});
