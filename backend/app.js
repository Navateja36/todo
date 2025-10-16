import express from 'express'
import mongoose from 'mongoose';
import post from './routes/post.routes.js'//post = address
import cors from 'cors'
mongoose.connect('mongodb://localhost:27017/mydatabase')
const app=express();
app.use(cors())
app.use(express.json())


app.use('/api/post',post) //jawaharcolony chandanagar -> road no 5


app.listen(5000)