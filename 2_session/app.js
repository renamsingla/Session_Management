const express= require('express');
const app= express();
const path= require('path');
const PORT=4444;

const session= require('express-session');
app.use(session({
    secret: 'notknownbytheuser', //for id generation, secret is required
    resave: false, //do not change the data
    saveUninitialized: true  //irrespective of requirement evryone will get a session ID
}))

app.use(express.urlencoded({extended:true}));


app.get('/login',(req,res)=>{
    if(req.session.user){
        return res.redirect('/profile');
    }
    res.sendFile(path.join(__dirname,'index.html'))
})

app.post('/login',(req,res)=>{
    const {username}= req.body;

    let userData={
        username,
        count:0
    }

    // setting the session- putting userData in the session
    req.session.user= userData;
    res.redirect('/profile');
})

app.get('/profile', (req,res)=>{
    if(!req.session.user){
         return res.redirect('/login');
    }

    req.session.user.count++;
    let userData= req.session.user;

    res.send(`welcome ${userData.username} with the count: ${userData.count}
        <br> <br>
        <a href='/logout'>
            <button>logout</button>
        </a>`)
})

app.get('/logout',(req,res)=>{
    req.session.destroy(function(error){
        res.redirect('/login');
    })
})


app.listen(PORT,()=>{
    console.log(`http://localhost:`+PORT);
})