const mongoose = require("mongoose");

const furnitureSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true ,enum:["Living-Room","Bed-Room","Dining","Office","Home-Decor"] },
  discountPercent: { type: Number, default: 0 },
  price: { type: Number, required: true },
//   inStock: { type: Boolean, default: true },
  availableQuantity: { type: Number, default: 0 },
  isReturnApplicable: { type: Boolean, default: true },
  rating: { type: Number, min: 0, max: 5 ,default: 0},
  dimensions: {
    width: String,
    height: String,
    depth: String,
  },
  materials: [String],
  colors: [String],
  images: {type: String,required: true},
  description:  {type: String,required: true}
},{
    timestamps:true
});

const Furniture = mongoose.model("Furniture", furnitureSchema);

module.exports = Furniture;