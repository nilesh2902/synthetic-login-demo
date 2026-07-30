const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

const USERNAME = "admin";
const PASSWORD = "admin123";

/*
---------------------------------------
Home
---------------------------------------
*/

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

/*
---------------------------------------
Login API
---------------------------------------
*/

app.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {

        return res.status(400).json({
            success:false,
            message:"Username or Password missing"
        });

    }

    if(username===USERNAME && password===PASSWORD){

        return res.status(200).json({
            success:true,
            message:"Login Successful"
        });

    }

    return res.status(401).json({
        success:false,
        message:"Invalid Credentials"
    });

});


/*
---------------------------------------
Health
---------------------------------------
*/

app.get("/health",(req,res)=>{

    res.status(200).json({
        status:"UP"
    });

});

/*
---------------------------------------
Status Endpoints
---------------------------------------
*/

app.get("/status/200",(req,res)=>{
    res.sendStatus(200);
});

app.get("/status/400",(req,res)=>{
    res.sendStatus(400);
});

app.get("/status/401",(req,res)=>{
    res.sendStatus(401);
});

app.get("/status/403",(req,res)=>{
    res.sendStatus(403);
});

app.get("/status/404",(req,res)=>{
    res.sendStatus(404);
});

app.get("/status/500",(req,res)=>{
    res.sendStatus(500);
});

/*
---------------------------------------
Delay
---------------------------------------
*/

app.get("/delay/:seconds",(req,res)=>{

    const seconds=parseInt(req.params.seconds);

    setTimeout(()=>{

        res.status(200).json({
            message:`Returned after ${seconds} seconds`
        });

    },seconds*1000);

});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{

    console.log(`Server running on ${PORT}`);

});
