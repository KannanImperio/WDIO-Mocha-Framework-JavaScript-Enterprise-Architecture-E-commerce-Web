const path = require('path')
const JsonReader = require('../utils/JsonReader')

const loginData = JsonReader.readJson(path.join(__dirname, '../testData/login-data.json'))
module.exports = loginData

