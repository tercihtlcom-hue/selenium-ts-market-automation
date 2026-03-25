import { WebDriver, By } from 'selenium-webdriver';
import { BasePage } from './BasePage';

export class MarketPage extends BasePage {
    constructor(driver: WebDriver) {
        super(driver);
    }

    async open() {
        await this.driver.get('https://www.demoblaze.com/');
        console.log("✅ Site açıldı.");
    }

    async clickLogin() {
        // Üst menüdeki "Log in" butonuna tıkla
        let loginButton = await this.waitForElement(By.id('login2'));
        await loginButton.click();
    }

    async login(user: string, pass: string) {
        // Modalın (pencerenin) açılmasını bekle
        let usernameField = await this.waitForElement(By.id('loginusername'));
        
        // Kullanıcı adı ve şifre yaz
        await usernameField.sendKeys(user);
        await this.driver.findElement(By.id('loginpassword')).sendKeys(pass);
        
        // "Log in" butonuna bas
        await this.driver.findElement(By.xpath("//button[text()='Log in']")).click();
        console.log("📝 Giriş bilgileri gönderildi.");
    }
}