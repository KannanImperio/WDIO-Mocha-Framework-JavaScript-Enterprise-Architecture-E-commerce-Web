const path = require('path')
const JsonReader = require('../utils/JsonReader')


module.exports = JsonReader.readJson(path.join(__dirname, '../testData/checkout-information.json'))