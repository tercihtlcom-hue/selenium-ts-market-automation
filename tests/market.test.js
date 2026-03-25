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
const selenium_webdriver_1 = require("selenium-webdriver");
function thyaoTest() {
    return __awaiter(this, void 0, void 0, function* () {
        let driver = yield new selenium_webdriver_1.Builder().forBrowser('MicrosoftEdge').build();
        try {
            console.log('🚀 Google Finance açılıyor...');
            yield driver.get('https://www.google.com/finance');
            // 1. Arama kutusunun görünür ve tıklanabilir olmasını bekle
            let searchBox = yield driver.wait(selenium_webdriver_1.until.elementLocated(selenium_webdriver_1.By.xpath('//input[contains(@aria-label, "ara") or contains(@aria-label, "Search")]')), 15000);
            // 2. ÖNCE TIKLA (Odaklanması için şart)
            yield searchBox.click();
            yield driver.sleep(500); // Yarım saniye bekleme
            // 3. İSMİ YAZ (Türk Hava Yolları)
            console.log('📝 Yazılıyor: Türk Hava Yolları');
            yield searchBox.sendKeys('Türk Hava Yolları');
            // 4. BİRAZ BEKLE VE ENTER'A BAS
            yield driver.sleep(1000);
            yield searchBox.sendKeys(selenium_webdriver_1.Key.ENTER);
            console.log('✅ İşlem tamam, 5 saniye bekle ve gör...');
            yield driver.sleep(5000);
        }
        catch (error) {
            console.error('❌ Hata:', error);
        }
        finally {
            yield driver.quit();
        }
    });
}
thyaoTest();
