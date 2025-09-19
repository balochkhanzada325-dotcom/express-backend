const userSchema =new Schema ({
    username : String,
    email : String,
    password : String,
    age : Number,
    gender : String
})
const userModel= mongoose.model("user", userSchema)
module.exports= userModel