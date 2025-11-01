const path =  require("path")
const {resolver} = require("./utils")

module.exports = {
    types:["template", "slice"],
    slices:["features","entities"],
    paths:{
        features: path.join(resolver(), "features"),
        entities: path.join(resolver(), "entities"),
    }
}