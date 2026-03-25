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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const selenium_webdriver_1 = require("selenium-webdriver");
const edge_1 = __importDefault(require("selenium-webdriver/edge"));
const MarketPage_1 = require("../pages/MarketPage");
function runTest() {
    return __awaiter(this, void 0, void 0, function* () {
        let options = new edge_1.default.Options();
        options.addArguments('--start-maximized');
        let driver = yield new selenium_webdriver_1.Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();
        try {
            const marketPage = new MarketPage_1.MarketPage(driver);
            yield marketPage.open();
            yield marketPage.clickLogin();
            // Rastgele bir giriş denemesi
            yield marketPage.login("ArifTest", "12345");
            console.log("🚀 Selenium burada canavar gibi çalışıyor!");
            yield driver.sleep(5000);
        }
        catch (e) {
            console.error("❌ Hata:", e);
        }
        finally {
            yield driver.quit();
        }
    });
}
runTest();
