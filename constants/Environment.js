const path = require('path')
const dotenv = require('dotenv')

//NOTE - Read ENV from .env
dotenv.config()
const env = process.env.ENV || 'qa'

// Load corresponding environment file
dotenv.config({
    path: path.join(__dirname,`../config/${env}.env`)
})

module.exports = {

    ENV: env,

    BASE_URL: process.env.BASE_URL,

    BROWSER: process.env.BROWSER

}