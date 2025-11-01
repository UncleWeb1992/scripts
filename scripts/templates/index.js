const createSLice = require("./genSlice.js")
const genPage = require("./genPage.js")
const genWidgets = require("./genWidgets.js")
const { types,slices } = require("../constants.js")

/**
 * @param {string} moduleName 
 * @param {string} type 
 * @param {string} slice 
 */
module.exports = (moduleName, type,slice) => {
    if(type === types[1]){
        createSLice(moduleName,slice)
    }else {
        slices.forEach(sl => {
            createSLice(moduleName,sl)
        })
        genPage(moduleName)
        genWidgets(moduleName)
    }
}