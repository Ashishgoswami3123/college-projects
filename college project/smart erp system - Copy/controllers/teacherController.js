const db = require("../config/db");
const bcrypt = require("bcrypt");




// ======================
// GET TEACHERS (ADMIN)
// ======================

exports.getTeachers = (req,res)=>{


const sql = `

SELECT id,name,email,role

FROM users

WHERE role='teacher'

ORDER BY id DESC

`;



db.query(sql,(err,result)=>{


if(err){

console.log(err);

return res.status(500).json({

message:"Database Error"

});

}



res.json(result);



});


};








// ======================
// ADD TEACHER
// ======================

exports.addTeacher = async(req,res)=>{


const {

name,

email,

password

}=req.body;




try{


const hashedPassword =
await bcrypt.hash(password,10);




const sql = `

INSERT INTO users

(name,email,password,role)

VALUES(?,?,?,'teacher')

`;




db.query(

sql,

[

name,

email,

hashedPassword

],


(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Email already exists"

});

}



res.json({

message:"Teacher Added Successfully"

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
// DELETE TEACHER
// ======================

exports.deleteTeacher = (req,res)=>{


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

message:"Teacher Deleted"

});


}


);



};









// ======================
// TEACHER DASHBOARD STATS
// ======================

exports.getTeacherStats = (req,res)=>{


const sql = `

SELECT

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



res.json({

students:result[0].students || 0,

teachers:result[0].teachers || 0

});


});


};









// ======================
// TEACHER VIEW STUDENTS
// ======================

exports.getTeacherStudents = (req,res)=>{


const sql = `

SELECT id,name,email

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



res.json(result);



});


};









// ======================
// TEACHER COURSES
// ======================

exports.getTeacherCourses = (req,res)=>{


const courses=[


{
name:"Programming",
credits:4
},


{
name:"Mathematics",
credits:4
},


{
name:"Digital Electronics",
credits:3
},


{
name:"Database System",
credits:4
}


];



res.json(courses);



};