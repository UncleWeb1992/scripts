const fs = require("fs");
const path = require("path")
const { textUpper,resolver } = require("../utils.js")


function genUi(pagePath, pageName) {
    fs.mkdirSync(pagePath,{recursive:true})

    fs.appendFileSync(path.join(pagePath, 'index.tsx'), `
interface I${textUpper(pageName)}Props {}
export const ${textUpper(pageName)}Widget = ({}: I${textUpper(pageName)}Props) => {
    return <div>${pageName}</div>   
}`.trim())
    fs.appendFileSync(path.join(pagePath, `${textUpper(pageName)}.module.css`),'')
}

/**
 * @param {string} moduleName 
 */
module.exports = (moduleName) => {
    const src = resolver()
    const name = textUpper(moduleName)
    const pagePath = path.join(src, "widgets", name)

    const isExist = fs.existsSync(pagePath)

    if(isExist){
        throw new Error(`Folder name "${name}" is exist in path ${pagePath}`)
    }
    genUi(pagePath,moduleName)
}