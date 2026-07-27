const express = require("express");

const router = express.Router();


const adminController =
require("../controllers/adminController");




// Students

router.get(
"/students-data",
adminController.getStudents
);



router.delete(
"/students/:id",
adminController.deleteStudent
);




// Add Student/Teacher

router.post(
"/add-user",
adminController.addUser
);




// Dashboard Stats

router.get(
"/admin-stats",
adminController.getStats
);



// Recent Users

router.get(
"/recent-users",
adminController.getRecentUsers
);



module.exports = router;