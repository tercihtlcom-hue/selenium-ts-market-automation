import { Builder } from 'selenium-webdriver';
import edge from 'selenium-webdriver/edge';
import { MarketPage } from '../pages/MarketPage';

async function runTest() {
    let options = new edge.Options();
    options.addArguments('--start-maximized');

    let driver = await new Builder().forBrowser('MicrosoftEdge').setEdgeOptions(options).build();

    try {
        const marketPage = new MarketPage(driver);
        await marketPage.open();

        await marketPage.clickLogin();

        // Rastgele bir giriş denemesi
        await marketPage.login("ArifTest", "12345");

        console.log("🚀 Selenium burada canavar gibi çalışıyor!");
        await driver.sleep(5000);

    } catch (e) {
        console.error("❌ Hata:", e);
    } finally {
        await driver.quit();
    }
}

runTest();