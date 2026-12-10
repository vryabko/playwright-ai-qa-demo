import { Page, Locator } from '@playwright/test';

// Covers the three checkout screens (your information, overview, complete).
// Each screen has only a few elements, so one class is easier to read than three.
export class CheckoutPage {
  // Step one: your information
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  // Step two: overview
  readonly itemNames: Locator;
  readonly itemTotal: Locator;
  readonly finishButton: Locator;
  // Complete
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.itemNames = page.getByTestId('inventory-item-name');
    this.itemTotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}
