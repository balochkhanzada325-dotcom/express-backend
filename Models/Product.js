const ProductSchema =new Schema ({
    name : String,
    quality : String,
    quantity : Number,
    price : Number
})
const ProductModel= mongoose.model("product", ProductSchema)
module.exports= ProductModel