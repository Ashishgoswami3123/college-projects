const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



// =======================
// SIGNUP
// =======================

exports.signup = async (req,res)=>{


const {name,email,password,role}=req.body;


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

message:"Signup Successful"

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







// =======================
// LOGIN
// =======================

exports.login = (req,res)=>{


const {email,password}=req.body;



const sql = `

SELECT *

FROM users

WHERE email=?

`;



db.query(

sql,

[email],


async(err,result)=>{


if(err){

console.log(err);


return res.status(500).json({

message:"Database Error"

});

}




if(result.length===0){

return res.json({

message:"User not found"

});

}




const user=result[0];



const match =
await bcrypt.compare(
password,
user.password
);



if(!match){

return res.json({

message:"Wrong Password"

});

}




const token = jwt.sign(

{

id:user.id,

role:user.role

},

"collegeerp_secret",

{

expiresIn:"1h"

}

);





res.json({

message:"Login Successful",

token:token,

id:user.id,

name:user.name,

email:user.email,

role:user.role,

profile_pic:user.profile_pic



});




}


);



};