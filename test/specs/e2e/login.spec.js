// POM Imports :                                                                                                            |
const LoginPage = require('../../pages/LoginPage.page') //-----------------------------|
const InventoryPage = require('../../pages/InventoryPage.page')//---------------------|
const CartPage = require('../../pages/CartPage.page')//---------------------------------|
const checkOutPageInformation = require('../../pages/CheckOutPage.page')//--------|
const CheckoutValidation = require('../../pages/CheckOutOverview.page')//-----------|
// Fixtures Import :                                                                                                          |
const loginData = require('../../../fixtures/userFixture')//---------------------------------|
const productsData = require('../../../fixtures/productFixture')//-------------------------|
const informationData = require('../../../fixtures/checkoutInformationFixture')//--------|
//--------------------------------------------------------------------------------------------|


describe('SauceDemo E2E (End to End Testing) ', () => {
    it('Verify user can login with Valid credentials', async () => {

        //-------------------------------------------LoginPage------------------------------------------------


        // open the Application
        await LoginPage.open()

        // Login using Valid Credentials
        await LoginPage.login(
            loginData.validUser1.username,
            loginData.validUser1.password
        )
        await expect(browser).toHaveUrl("https://www.saucedemo.com/inventory.html")


        //-------------------------------------ProductPage----------------------------------------------



        // Add Multiple productsTotheCart : 
        await InventoryPage.addMultipleProductsToCart(
            productsData.productsToAdd1
        )

        // Verify 3 products are added to cart
        await expect($('.shopping_cart_badge')).toHaveText('3')

        await InventoryPage.clickCartPage()
        await expect(browser).toHaveUrl('https://www.saucedemo.com/cart.html')

        await browser.pause(3000)

        // -----------------------------------------Cart Page----------------------------------------


        // Asserting the Cart Page products. 
        const actualProducts = await CartPage.getCartProducts()
        const expectedProducts = productsData.productsToAdd1

        console.log(JSON.stringify(actualProducts));
        console.log(JSON.stringify(expectedProducts));
        expect(actualProducts).toEqual(expectedProducts)

        await CartPage.checkOutClickButton()
        const curentUrl = await browser.getUrl()
        await expect(curentUrl).toContain('/checkout-step-one.html')

        // -------------------------------------------CheckOut Information Page---------------------------------


        // Fill the CheckOut Page Information 
        await checkOutPageInformation.fillInformation(
            informationData.FirstName,
            informationData.LastName,
            informationData.PostalCode
        )
        const checkOutCurrentUrl = await browser.getUrl()
        await expect(checkOutCurrentUrl).toContain('checkout-step-two.html')

        //------------------------------------------Checout Products and Price Assertion-------------------------------

        // CheckOut Page Assertion : 

        const products = await CheckoutValidation.productsList()



        // Price Assertions : 

        const calculatedValue = await CheckoutValidation.getProductPrize()
        const displayedValue = await CheckoutValidation.disPlayedPrize()

        await expect(displayedValue).toEqual(calculatedValue)
        console.log(` The Displayed value of total is ::: ${displayedValue} is equal to Calculated Value ::: ${calculatedValue}`);

        //----------------------------------------------CheckOut complete--------------------------------
        // Click FinishButton : 

        await CheckoutValidation.clickFinishButton()
        const url = await (browser).getUrl()
        await expect(url).toContain('/checkout-complete.html')
        await browser.pause(2000)


        //-------------------------------------Thank You!---------------------------------------------

    });
});