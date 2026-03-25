"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BasePage = void 0;
const selenium_webdriver_1 = require("selenium-webdriver");
class BasePage {
    constructor(driver) {
        this.driver = driver;
    }
    waitForElement(locator_1) {
        return __awaiter(this, arguments, void 0, function* (locator, timeout = 10000) {
            const element = yield this.driver.wait(selenium_webdriver_1.until.elementLocated(locator), timeout);
            return yield this.driver.wait(selenium_webdriver_1.until.elementIsVisible(element), timeout);
        });
    }
}
exports.BasePage = BasePage;
