import { WebDriver, By, until, WebElement } from 'selenium-webdriver';

export class BasePage {
    protected driver: WebDriver;

    constructor(driver: WebDriver) {
        this.driver = driver;
    }

    async waitForElement(locator: By, timeout = 10000): Promise<WebElement> {
        const element = await this.driver.wait(until.elementLocated(locator), timeout);
        return await this.driver.wait(until.elementIsVisible(element), timeout);
    }
}