const BasePage = require('../pages/BasePage.page')

class InventoryPage extends BasePage {

    get inventoryItems() {
        return $$(".inventory_item")
    }

    get cartPage() {
        return $('.shopping_cart_link')
    }


    async addProductsToCart(productName) {
        const products = await this.inventoryItems

        for (const product of products) {
            const currentProducts = await product.$('.inventory_item_name').getText()

            if (currentProducts.trim() === productName) {
                await product.$('button').click()
                break
            }
        }

    }

    async addMultipleProductsToCart(productsToAdd) {
        for (const productName of productsToAdd) {
            await this.addProductsToCart(productName)

        }
    }

    async clickCartPage() {
        await this.cartPage.click()
    }
}

module.exports = new InventoryPage()