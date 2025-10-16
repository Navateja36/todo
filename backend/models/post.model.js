import mongoose  from "mongoose";
//connect in app.js
const postSchema=mongoose.Schema({
    title:String,
    content:String,
    // isCompleted:{type:Boolean,default: false}
})
export default mongoose.model("posts",postSchema);