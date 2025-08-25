// sort_products_slow.js

const { Builder, By, Key, until } = require("selenium-webdriver");

(async function sortProducts() {
  let driver = await new Builder().forBrowser("chrome").build();

  try {
    // 1. Aller sur la page de login
    await driver.get("https://www.saucedemo.com");
    await driver.sleep(1500);

    // Se connecter
    await driver.findElement(By.id("user-name")).sendKeys("standard_user");
    await driver.findElement(By.id("password")).sendKeys("secret_sauce", Key.RETURN);
    await driver.sleep(2000);

    // Attendre que la page des produits soit chargée
    await driver.wait(until.elementLocated(By.className("product_sort_container")), 5000);
    await driver.sleep(1500);

    // 2. Appliquer le tri "Price (low to high)"
    let sortSelect = await driver.findElement(By.className("product_sort_container"));
    await sortSelect.sendKeys("Price (low to high)");
    await driver.sleep(2000);

    // 3. Récupérer les produits affichés (nom + prix)
    let names = await driver.findElements(By.className("inventory_item_name"));
    let prices = await driver.findElements(By.className("inventory_item_price"));
    await driver.sleep(1500);

    console.log("Les 3 produits les moins chers :");
    for (let i = 0; i < 3; i++) {
      let name = await names[i].getText();
      let price = await prices[i].getText();
      console.log(`${i + 1}. ${name} - ${price}`);
      await driver.sleep(1000); // pause entre chaque affichage
    }

    await driver.sleep(4000); // Attendre avant de fermer pour voir la page finale
  } finally {
    await driver.quit();
  }
})();
