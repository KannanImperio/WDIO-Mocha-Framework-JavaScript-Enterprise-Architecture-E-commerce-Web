
class BasePage {
    async open(url) {
        await browser.url(url)
        await browser.maximizeWindow()
    }

    async click(element) {
        await element.waitForClickable()
        await element.click()
    }

    async setValue(element, text) {
        await element.waitForDisplayed()
        await element.setValue(text)
    }

    async getText(element) {
        return element.getText()
    }

}
module.exports = BasePage