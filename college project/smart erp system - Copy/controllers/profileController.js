const db = require("../config/db");


exports.uploadProfile = (req,res)=>{


let id = req.body.id;

const db = require("../config/db");


exports.uploadProfile = (req,res)=>{


console.log("FILE:",req.file);
console.log("BODY:",req.body);



if(!req.file){

return res.status(400).json({

message:"No image received"

});

}



let id = req.body.id;

let image = req.file.filename;



if(!id){

return res.status(400).json({

message:"User ID missing"

});

}



db.query(

"UPDATE users SET profile_pic=? WHERE id=?",

[image,id],


(err,result)=>{


if(err){

console.log("MYSQL ERROR:",err);

return res.status(500).json({

message:err.message

});

}



res.json({

message:"Profile Updated",

image:image

});


}


);


};


db.query(

"UPDATE users SET profile_pic=? WHERE id=?",

[image,id],

(err,result)=>{


if(err){

console.log("MYSQL ERROR:",err);

return res.status(500).json({

message:err.message

});

}


res.json({

message:"Profile Updated",

image:image

});


}

);


};