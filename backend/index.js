const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const User =require('./models/User');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const multer=require('multer');
const upload=multer({dest:'uploads/'});

const app=express();

const secret="AnishKumar!@#$%^&*()";


app.use(cors({credentials:true, origin:'http://localhost:5173'}));
app.use(express.json());
app.use(cookieParser());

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

app.post('/post',upload.single('file'),(req,res)=>{
    res.json({files:req.file});
})



app.listen(PORT,()=> console.log(`Server Started at PORT:${PORT}`));

//mongodb+srv://blog1:aOCm324Z6PRYJVVr@cluster0.xwrcnqh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

//aOCm324Z6PRYJVVr