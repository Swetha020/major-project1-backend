const mongoose = require("mongoose")

const addressSchema = new mongoose.Schema({
    doorNo: {type: String,required: true},
    street: {type: String,required: true},
    city: {type: String,required: true},
    state: {type: String,required: true},
    pincode: {type: Number, required: true}
},{timestamps:true})

const Address = mongoose.model("Address",addressSchema)

module.exports=Address;