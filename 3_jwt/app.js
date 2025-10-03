const express= require('express');
const app= express();
const path= require('path');
const PORT= 4441;

const cookieParser= require('cookie-parser')
app.use(cookieParser());

const jwt= require('jsonwebtoken');
const JWT_SECRET= "decneicnjvbjrgvd";

app.use(express.urlencoded({extended:true}));

app.get('/login', (req,res)=>{
    let token= req.cookies.token
    let userData;
    try{
        userData= jwt.verify(token, JWT_SECRET);
    } catch(error){
       return res.sendFile(path.join(__dirname,'index.html'));
    }
    res.redirect('/profile');
})

app.post('/login',(req,res)=>{
    const {username}= req.body;

    let userData= {
        username,
        count:0
    }

    var token= jwt.sign(userData, JWT_SECRET); 
    res.cookie('token',token,{ //not using JSON.stringify because token is already a string
        httpOnly:true
    } )

    res.redirect('/profile');
})

app.get('/profile',(req,res)=>{
    var token= req.cookies.token //not using JSON.parse because token is not an object
    if(!token){
        return res.redirect('/login');
    }

    var userData;
    try{
        userData= jwt.verify(token, JWT_SECRET);
    } catch(error){
        res.redirect('/login');
    }
    
    userData.count++;

    // re generating the token after updating the payload
    token= jwt.sign(userData, JWT_SECRET);
    res.cookie('token',token,{
        httpOnly:true
    } )
    res.send(`welcome ${userData.username} and the count is ${userData.count}
        <br><br>
        <a href='/logout'>
        <button>logout</button>
        </a>`
    )   
})

app.get('/logout',(req,res)=>{
    res.cookie('token',"",{
        httpOnly:true
    })
    res.redirect('/login');
})


app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT);
})