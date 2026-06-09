const fs = require('fs')

class JsonReader {

    static readJson(filepath) {

        const data = fs.readFileSync(filepath, 'utf-8')
        return JSON.parse(data)
    }
}

module.exports = JsonReader;