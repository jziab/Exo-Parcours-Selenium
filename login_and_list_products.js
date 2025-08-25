const { Builder, By, Key } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

(async function loginAndListProducts() {
  let options = new chrome.Options();
  options.addArguments("--disable-popup-blocking");
  options.addArguments("--disable-infobars");
  options.addArguments("--disable-notifications");
  options.addArguments("--disable-save-password-bubble");

  let driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();

  try {
    await driver.get("https://www.saucedemo.com");

    // Connexion
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce", Key.RETURN);

    await driver.sleep(2000);

    // Lister les produits
    let products = await driver.findElements(By.className("inventory_item_name"));
    console.log("Produits disponibles sur SauceDemo :");
    for (let i = 0; i < products.length; i++) {
      console.log(`${i + 1}. ${await products[i].getText()}`);
    }

    await driver.sleep(3000);
  } finally {
    await driver.quit();
  }
})();
