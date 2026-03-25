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
exports.MarketPage = void 0;
const selenium_webdriver_1 = require("selenium-webdriver");
const BasePage_1 = require("./BasePage");
class MarketPage extends BasePage_1.BasePage {
    constructor(driver) {
        super(driver);
    }
    open() {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.driver.get('https://www.demoblaze.com/');
            console.log("✅ Site açıldı.");
        });
    }
    clickLogin() {
        return __awaiter(this, void 0, void 0, function* () {
            // Üst menüdeki "Log in" butonuna tıkla
            let loginButton = yield this.waitForElement(selenium_webdriver_1.By.id('login2'));
            yield loginButton.click();
        });
    }
    login(user, pass) {
        return __awaiter(this, void 0, void 0, function* () {
            // Modalın (pencerenin) açılmasını bekle
            let usernameField = yield this.waitForElement(selenium_webdriver_1.By.id('loginusername'));
            // Kullanıcı adı ve şifre yaz
            yield usernameField.sendKeys(user);
            yield this.driver.findElement(selenium_webdriver_1.By.id('loginpassword')).sendKeys(pass);
            // "Log in" butonuna bas
            yield this.driver.findElement(selenium_webdriver_1.By.xpath("//button[text()='Log in']")).click();
            console.log("📝 Giriş bilgileri gönderildi.");
        });
    }
}
exports.MarketPage = MarketPage;
