const BasePage = require('./BasePage.page')

class ChecOutPriceOverview {
    get productsLocator() {
        return $$('.inventory_item_name')
    }

    get productsPrizeLocator() {
        return $$('.inventory_item_price')
    }

    get itemTotal() {
        return $('.summary_subtotal_label')
    }

    get clickFinish() {
        return $('#finish')
    }

    async productsList() {
        const products = await this.productsLocator
        const productPrize = await this.productsPrizeLocator

        for (let i = 0; i < products.length; i++) {

            const productsNameList = await products[i].getText()
            const productsPrizeList = await productPrize[i].getText()

            console.log(`Product number  ${i + 1} and the Product Name is ${productsNameList} & the respected price is ${productsPrizeList} `);
        }
    }

    async getProductPrize() {
        const productPrices = await this.productsPrizeLocator

        let total = 0

        for (const price of productPrices) {

            // Iterate  :

            const numericPrices = parseFloat((await price.getText()).replace("$", ""))

            total += numericPrices

        }
        return Number(total)
    }

    async disPlayedPrize() {

        const disPlayedPrizeText = await this.itemTotal.getText()

        const trimmedDisplayedPrize = Number(disPlayedPrizeText.replace("Item total: $", ""))

        console.log(`
========== ITEM TOTAL ==========
Displayed Item Total : $${trimmedDisplayedPrize}
================================
`)

        return trimmedDisplayedPrize
    }

    async clickFinishButton() {
        await this.clickFinish.click()
        return
    }

}

module.exports = new ChecOutPriceOverview()