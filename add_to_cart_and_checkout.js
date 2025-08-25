const { Builder, By, Key, until } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");

(async function addToCartAndCheckout() {
  let options = new chrome.Options();
  options.addArguments("--disable-popup-blocking");
  options.addArguments("--disable-infobars");
  options.addArguments("--disable-notifications");
  options.addArguments("--disable-save-password-bubble");

  let driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();

  try {
    await driver.get("https://www.saucedemo.com");
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce", Key.RETURN);

    await driver.wait(until.elementLocated(By.className("inventory_item")), 5000);

    // Ajouter 2 produits
    let addButtons = await driver.findElements(By.css(".btn_inventory"));
    await addButtons[0].click();
    await driver.sleep(1000);
    await addButtons[1].click();

    // Aller au panier
    await driver.findElement(By.className("shopping_cart_link")).click();
    await driver.sleep(1000);

    // Checkout
    await driver.findElement(By.id("checkout")).click();
    await driver.sleep(1000);

    await driver.findElement(By.id("first-name")).sendKeys("Test");
    await driver.findElement(By.id("last-name")).sendKeys("User");
    await driver.findElement(By.id("postal-code")).sendKeys("75001");

    await driver.findElement(By.id("continue")).click();
    await driver.sleep(1000);

    await driver.findElement(By.id("finish")).click();
    await driver.sleep(1500);

    // Vérification
    let confirmation = await driver.findElement(By.className("complete-header")).getText();
    if (confirmation === "THANK YOU FOR YOUR ORDER") {
      console.log("Test réussi : commande validée !");
    } else {
      console.log("Test échoué : message non trouvé !");
    }

    await driver.sleep(3000);
  } finally {
    await driver.quit();
  }
})();
