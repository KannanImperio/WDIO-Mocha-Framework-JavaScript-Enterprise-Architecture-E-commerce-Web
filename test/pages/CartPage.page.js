const BasePage = require("./BasePage.page");

class CartPage extends BasePage {

    get cartItemsName() {
        return $$('.inventory_item_name')
    }

    get checkOutClick() {
        return $('#checkout')
    }


    async getCartProducts() {
        const productName = []

        const products = await this.cartItemsName

        for (const product of products) {


            productName.push(await product.getText())
        }
        return productName
    }

    async checkOutClickButton() {
        await this.checkOutClick.click()
    }
}

module.exports = new CartPage()