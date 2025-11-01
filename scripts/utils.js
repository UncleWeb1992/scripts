const path = require("path")

/**
 * 
 * @description Upper first word
 * @param {string} text 
 * @returns {string}
 */
function textUpper(text) {
    return text[0].toUpperCase() + text.slice(1).toLowerCase() 
}

/**
 * 
 * @returns path to src folder
 */
function resolver(){ 
    return path.resolve(__dirname, "..", 'src')
}

module.exports = { resolver, textUpper }