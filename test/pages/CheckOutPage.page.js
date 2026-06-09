
const BasePage = require('../pages/BasePage.page')

class CheckoutPage extends BasePage {

    get firstName() {
        return $('#first-name')
    }

    get lastName() {
        return $('#last-name')
    }

    get postalCode() {
        return $('#postal-code')
    }

    get clickContinue() {
        return $('#continue')
    }


    async fillInformation(FirstName, LastName, PostalCode) {

        await this.setValue(this.firstName, FirstName)
        await this.setValue(this.lastName, LastName)
        await this.setValue(this.postalCode, PostalCode)
        await this.click(this.clickContinue)

    }

}

module.exports = new CheckoutPage()