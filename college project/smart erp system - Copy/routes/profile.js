const express = require("express");

const router = express.Router();

const multer = require("multer");


const profileController =
require("../controllers/profileController");



const storage = multer.diskStorage({

destination:(req,file,cb)=>{

cb(null,"public/uploads");

},


filename:(req,file,cb)=>{

cb(null,Date.now()+"-"+file.originalname);

}

});


const upload = multer({
storage:storage
});



router.post(
"/upload-profile",
upload.single("profile_pic"),
profileController.uploadProfile
);



module.exports = router;