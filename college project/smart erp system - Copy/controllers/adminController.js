const db = require("../config/db");
const bcrypt = require("bcrypt");




// ======================
// GET STUDENTS
// ======================

exports.getStudents = (req,res)=>{


const sql = `

SELECT id,name,email,role

FROM users

WHERE role='student'

ORDER BY id DESC

`;



db.query(sql,(err,result)=>{


if(err){

console.log(err);

return res.status(500).json({

message:"Database Error"

});

}



res.json(result || []);



});


};









// ======================
// DELETE STUDENT
// ======================

exports.deleteStudent = (req,res)=>{


const id = req.params.id;



db.query(

"DELETE FROM users WHERE id=?",

[id],


(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Delete Failed"

});

}



res.json({

message:"Student Deleted"

});


}


);


};











// ======================
// ADD USER
// ======================

exports.addUser = async(req,res)=>{


const {

name,

email,

password,

role


}=req.body;




try{


const hashedPassword =

await bcrypt.hash(password,10);




const sql = `

INSERT INTO users

(name,email,password,role)

VALUES(?,?,?,?)

`;





db.query(

sql,

[

name,

email,

hashedPassword,

role || "student"

],


(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Email already exists"

});

}



res.json({

message:"User Added Successfully"

});


}



);



}

catch(error){


console.log(error);


res.status(500).json({

message:"Server Error"

});


}



};











// ======================
// ADMIN STATS
// ======================

exports.getStats = (req,res)=>{


const sql = `

SELECT

COUNT(*) AS totalUsers,

SUM(role='student') AS students,

SUM(role='teacher') AS teachers


FROM users

`;



db.query(sql,(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Database Error"

});

}




const stats=result[0];



res.json({

totalUsers:stats.totalUsers || 0,

students:stats.students || 0,

teachers:stats.teachers || 0

});



});



};












// ======================
// RECENT USERS
// ======================

exports.getRecentUsers = (req,res)=>{


const sql = `

SELECT id,name,email,role

FROM users

ORDER BY id DESC

LIMIT 5

`;



db.query(sql,(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Database Error"

});

}



res.json(result || []);



});



};