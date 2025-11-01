const fs = require("fs");
const path = require("path")
const { textUpper,resolver } = require("../utils.js")
const { slices } = require("../constants.js")

const reduxTemplate = require("./reduxTemplate.js")

function genModelDirs(slicePath,moduleName) {
    fs.mkdirSync(slicePath)
    fs.mkdirSync(path.join(slicePath,'store'))
    fs.appendFileSync(path.join(slicePath,'store','reducer.ts'), reduxTemplate(moduleName))
    fs.appendFileSync(path.join(slicePath,'store','selectors.ts'),'')

    fs.mkdirSync(path.join(slicePath,'types'))
    fs.appendFileSync(path.join(slicePath,'types', 'index.ts'), `
export interface IStoreSchema {}
export interface I${textUpper(moduleName)} {}
`.trim())

    fs.mkdirSync(path.join(slicePath,'constants'))
    fs.appendFileSync(path.join(slicePath, 'constants', 'index.ts'), '')
}

function genUi(slicePath, moduleName) {
    fs.mkdirSync(path.join(slicePath, 'ui'))

    fs.appendFileSync(path.join(slicePath,'ui', 'index.tsx'), `
interface I${textUpper(moduleName)}Props {}
export const ${textUpper(moduleName)} = ({}: I${textUpper(moduleName)}Props) => {
    return <div>${moduleName}</div>   
}`.trim())
    fs.appendFileSync(path.join(slicePath, `${textUpper(moduleName)}.module.css`),'')
}

/**
 * @param {string} moduleName 
 * @param {string} type 
 * @param {string} slice 
 */
module.exports = (moduleName,slice) => {
    const src = resolver()
    const name = textUpper(moduleName)
    const slicePath = path.join(src, slice, name)

    const isExist = fs.existsSync(slicePath)
    const isIncludeUi = slice !== slices[1]

    if(isExist){
        throw new Error(`Folder name "${name}" is exist`)
    }
    // Create slice folder
    fs.mkdirSync(slicePath,{recursive:true})

    // Create api folder
    fs.mkdirSync(path.join(slicePath, 'api'))
    fs.appendFileSync(path.join(slicePath,'api', 'index.ts'),`export const ${moduleName}Api = () => {}`)

    // Create model folder
    genModelDirs(path.join(slicePath,'model'),moduleName)

    // If no entities add ui folder
    if(isIncludeUi){
        genUi(slicePath, moduleName)
    }

    // Add public api
    fs.appendFileSync(path.join(slicePath,'index.ts'),`
export * from "./model/store/selectors"
export { ${moduleName}Reducer } from "./model/store/reducer"
export * from "./model/constants"
export { I${textUpper(moduleName)} } from "./model/types"
export { ${moduleName}Api } from "./api"
${isIncludeUi ? `export { ${textUpper(moduleName)} } from "./ui/"` : '' }
`.trim())
}