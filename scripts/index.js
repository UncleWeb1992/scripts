const generate = require("./templates/index.js")
const {slices,types} = require("./constants.js")

const type = process.argv[2]
const moduleName = process.argv[3]
const slice = process.argv[4]

if(!types.includes(type)){
    throw new Error ("Please inter type of " + types.join(', '))
}

if(type === types[1] && !slices.includes(slice)) {
    throw new Error ("Please inter slice of " + slices.join(', '))
}

if(!moduleName) {
    throw new Error ("Inter module name")
}

generate(moduleName,type,slice)