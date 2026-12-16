
const { test, expect } = require('@playwright/test');

    async function login({ page }) {
        await page.locator("//input[@id='userEmail']").fill("naidusumanth55@gmail.com");
        await page.locator("//input[@id='userPassword']").fill("Sumanth@123");
        await page.locator("//input[@id='login']").click();
    };

test("my playwright testcases", async ({ page }) => {
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await login({ page });
    let products = page.locator(".card");
    let productscount = await products.count();
    for (let i = 0; i < productscount; i++)
    {
        let product = products.nth(i);

        let productName = await product.locator("b").textContent();

        if (productName?.trim() === "ADIDAS ORIGINAL") {

            await product.getByRole("button", {
                name: "Add To Cart"
            }).click();

            break;

            await page.getByRole("button", { name: "Cart" }).click();
            await expect(page.getByText("$ 11500")).toBeVisible();
        }
    };

    

    
});
