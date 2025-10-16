import express from "express";
import postModel from "../models/post.model.js";

const router =express.Router();


router.post('/create',async (req,res)=>{// title -task no 1 , content : hello world submit //apartname 
    const title= req.body.title;//task no 1
    const content =req.body.content;// dsa 100
    const post=await postModel.create({
        title,
        content
    })
    /*
        post._id:6546516516516165,
        title:'task no 1',
        content:'dsa 100'
    */
    res.send({posts:post,message:"post created"})
})




router.get('/feed',async(req,res)=>{
    const post=await postModel.find({})
    res.send({posts:post})
})





//let
//delete/:id
router.delete('/delete/:id',async(req,res)=>{
    const id=req.params.id;
    const deletepost=await postModel.findByIdAndDelete(id);
    if (!deletepost) {
        return res.status(404).json({ message: 'Post not found.' });
    }
    res.status(200).json({ message: 'Post deleted successfully.' }); 
})  




router.put('/update/:id',async(req,res)=>{
    const id=req.params.id;//task :today task 1 content :bye world 
    const updateFields = req.body; 
    const updatepost=await postModel.findByIdAndUpdate(id,updateFields,{new:true})
    res.status(200).json({ message: 'Post updated successfully.', posts: updatepost });

})

export default router;