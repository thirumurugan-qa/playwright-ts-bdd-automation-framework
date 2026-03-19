import { Page } from 'playwright/test';
import { basePage } from './basePage';
import {ProductsPage} from './productPage';

export class PageFactory {
   readonly page: Page;

  constructor(page: Page) {

   this.page=page;
  }

  get basePage(): basePage {
   return new basePage(this.page);
  }
 get productsPage(): ProductsPage {
  return new ProductsPage(this.page);
  }
}