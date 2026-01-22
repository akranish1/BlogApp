const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const User =require('./models/User');
const Post=require('./models/Post');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer=require('multer');
const upload=multer({dest:'uploads/'});
const fs=require('fs');

const app=express();

const secret="Anish!@#$%^&*()";


app.use(cors({credentials:true, origin:'http://localhost:5173'}));
app.use(express.json());
app.use(cookieParser());
app.use("/uploads",express.static("uploads"));

mongoose.connect('mongodb+srv://blog1:aOCm324Z6PRYJVVr@cluster0.xwrcnqh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
const PORT=8000;




app.post('/register', async (req,res)=>{
    const {username, password}=req.body;
    try{
        const hashed= await bcrypt.hash(password, 10); 
        const userDoc=await User.create({username,password:hashed});
        res.json(userDoc);
    }
    catch(e){
        res.status(400).json({msg:"User already exist"})
    }
})

app.post('/login',async(req,res)=>{
    const {username,password}=req.body;

  const userDoc = await User.findOne({username});
  const isMatch = await bcrypt.compare(password, userDoc.password);
  if (isMatch) {
    jwt.sign({username,id:userDoc._id},secret,{}, (err,token)=>{
        if(err) throw err;
        res.cookie('token',token).json({id:userDoc._id,username});
    })
  }
  else{
    res.status(400).json({ msg: "Invalid credentials" });
  }
  
})

app.get('/profile', (req,res) =>{
    const{token}=req.cookies;
    jwt.verify(token,secret,{},(err,info)=>{
        if(err) throw err;
        res.json(info);
    });
});

app.post('/logout', (req,res)=>{
    res.cookie('token','').json('logged out');
})

app.post('/post',upload.single('file'),async (req,res)=>{
    const {originalname,path}=req.file;
    const parts=originalname.split('.');
    const ext=parts[parts.length-1];
    const newPath=path+'.'+ext;
    fs.renameSync(path,newPath);
    const finalPath = newPath.replace(/\\/g, "/");

    const{token}=req.cookies;
    jwt.verify(token,secret,{},async(err,info)=>{
        if(err) throw err;
        const {title,summary,content}=req.body;
    const postDoc =await Post.create({
        title,
        summary,
        content,
        cover:finalPath,
        author:info.id,
    })

    res.json({postDoc});
        res.json(info);
    });
 
})

app.put("/post",upload.single('file'),async (req,res)=>{
    let newPath=null;
    if(req.file)
    {
        const {originalname,path}=req.file;
    const parts=originalname.split('.');
    const ext=parts[parts.length-1];
    newPath=path+'.'+ext;
    fs.renameSync(path,newPath);
    newPath = newPath.replace(/\\/g, "/");
    }

    const{token}=req.cookies;
    jwt.verify(token,secret,{},async(err,info)=>{
        if(err) throw err;
        const {id,title,summary,content}=req.body;
        const postDoc=await Post.findById(id);
        const isAuthor=JSON.stringify(postDoc.author)===JSON.stringify(info.id);
        if(!isAuthor)
        {
            res.status(400).json('you are not the Author');
        }

     postDoc.set({
                title,
                summary,
                content,
                cover: newPath ? newPath : postDoc.cover,
            });

            await postDoc.save();

            res.json(postDoc);
    });
})

app.get('/post',async(req,res)=>{
   res.json(await Post.find().populate('author',['username'])
            .sort({createdAt:-1}).limit(20));
   
})

app.get('/post/:id', async(req,res)=>{
    const{id}=req.params;
    const postDoc=await Post.findById(id).populate('author',['username']);
    res.json(postDoc);
})



app.listen(PORT,()=> console.log(`Server Started at PORT:${PORT}`));

//mongodb+srv://blog1:aOCm324Z6PRYJVVr@cluster0.xwrcnqh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

//aOCm324Z6PRYJVVr