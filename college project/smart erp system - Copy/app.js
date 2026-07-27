require("dotenv").config();

const express = require("express");
const path = require("path");
const multer = require("multer");

require("./config/db");


const app = express();


// =======================
// Middleware
// =======================

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));


const storage = multer.diskStorage({

    destination:function(req,file,cb){

        cb(null,"public/uploads");

    },

    filename:function(req,file,cb){

        cb(null,Date.now()+"-"+file.originalname);

    }

});


const upload = multer({
    storage:storage
});

// Static files (CSS, JS, Images)

app.use(express.static(
    path.join(__dirname,"public")
));




// =======================
// Routes
// =======================

const authRoutes = require("./routes/auth");
app.use(authRoutes);



const adminRoutes = require("./routes/admin");
app.use(adminRoutes);



const teacherRoutes = require("./routes/teacher");
app.use(teacherRoutes);




const profileRoutes = require("./routes/profile");
app.use(profileRoutes);







// =======================
// Pages
// =======================


// Home

app.get("/",(req,res)=>{

    res.send("Smart College ERP Running");

});




// Signup

app.get("/signup",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","signup.html")
    );

});




// Login

app.get("/login",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","login.html")
    );

});




// Student Dashboard

app.get("/dashboard",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","dashboard.html")
    );

});




// Profile

app.get("/profile",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","profile.html")
    );

});




// Admin Dashboard

app.get("/admin",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","admin.html")
    );

});




// Students

app.get("/students",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","students.html")
    );

});



app.get("/add-student",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","add-student.html")
    );

});




// Teachers

app.get("/teachers",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","teachers.html")
    );

});


// Teacher Dashboard

app.get("/teacher",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","teacher.html")
    );

});



// Teacher Students Page

app.get("/teacher-students-page",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","teacher-students.html")
    );

});

// Teacher Students Page

app.get("/teacher-students",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","teacher-students.html")
    );

});



app.get("/add-teacher",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","add-teacher.html")
    );

});




// Attendance

app.get("/attendance",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","attendance.html")
    );

});




// Courses

app.get("/courses",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","courses.html")
    );

});




// Results

app.get("/results",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","results.html")
    );

});




// Notices

app.get("/notices",(req,res)=>{

    res.sendFile(
        path.join(__dirname,"views","notices.html")
    );

});





// =======================
// Server
// =======================


const PORT = 3000;


app.listen(PORT,()=>{

console.log(
`Server running on http://localhost:${PORT}`
);

});