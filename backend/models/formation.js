const mongoose= require("mongoose")
const formationSchema= mongoose.Schema({
    title:{
        type:String,
        required: true
    },
      description:{
        type:String,
        required: true
    },
      time:{
        type:String,
    },
    image:{
      type:String
    }
    
}, {timestamps: true})
module.exports = mongoose.model("Formations", formationSchema)