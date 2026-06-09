const BasePage = require('./BasePage.page')


class LoginPage extends BasePage {

    async open() {
        await super.open('/')
    }

    get usernameTextBox() {
        return $('#user-name')
    }

    get passwordTextBox() {
        return $('#password')
    }

    get loginButton() {
        return $('#login-button')
    }



    async login(username, password) {
        await this.setValue(this.usernameTextBox, username)
        await this.setValue(this.passwordTextBox, password)
        await this.click(this.loginButton)
    }
}

module.exports = new LoginPage()