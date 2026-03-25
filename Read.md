Markdown

# 🚀 Selenium WebDriver & TypeScript: Automation Study

Bu proje, **Selenium WebDriver** ve **TypeScript** kullanılarak modern web otomasyonu tekniklerini (Page Object Model) uygulamak amacıyla geliştirilmiştir. Proje kapsamında bot engelleme mekanizmaları analiz edilmiş ve stabil otomasyon senaryoları kurgulanmıştır.

## 🛠️ Tech Stack

- **Language:** TypeScript
- **Tool:** Selenium WebDriver
- **Browser:** Microsoft Edge (msedgedriver)
- **Runtime:** Node.js

## 🎯 Kazanımlar ve Teknik Detaylar

- **Page Object Model (POM):** Test senaryoları ve sayfa elementleri birbirinden ayrılarak sürdürülebilir bir mimari kuruldu.
- **TypeScript Integration:** Tip güvenli (Type-safe) test kodları yazıldı ve `tsc` ile derleme süreçleri yönetildi.
- **Bot Detection Analysis:** Google Finance gibi platformlardaki otomasyon engelleri analiz edilerek, farklı stratejiler (Actions API, JS Executor) denendi.
- **Stability:** `until.elementLocated` gibi dinamik beklemelerle testlerin senkronizasyonu sağlandı.

## 📂 Proje Yapısı

```text
├── pages/
│   ├── BasePage.ts     # Driver yönetim sınıfı
│   └── MarketPage.ts   # Elementler ve metodlar
├── tests/
│   └── market.test.ts  # Test senaryosu
├── dist/               # JS çıktı klasörü
├── tsconfig.json       # TS yapılandırması
└── package.json        # Bağımlılıklar
🚀 Başlatma
Bağımlılıkları kurun:

Bash
npm install
TypeScript kodunu JavaScript'e derleyin:

Bash
npx tsc
Testi çalıştırın:

Bash
node dist/tests/market.test.js
📝 Notlar
Bu çalışma, otomasyon süreçlerindeki güvenlik duvarlarını aşma, modüler kod yapısı kurma ve TypeScript/JavaScript derleme süreçlerini kavrama amacıyla tamamlanmıştır.
```
