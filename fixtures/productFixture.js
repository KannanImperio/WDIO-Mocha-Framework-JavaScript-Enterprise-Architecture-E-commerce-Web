const path = require('path')
const JsonReader = require('../utils/JsonReader.js')

module.exports = JsonReader.readJson(path.join(__dirname, '../testData/products-data.json'
))