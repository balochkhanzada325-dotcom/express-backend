const CousreSchema =new Schema ({
    name : String,
    faculty : String,
    duration : Number,
    field : String
})
const CourseModel= mongoose.model("course", CousreSchema)
module.exports= CourseModel