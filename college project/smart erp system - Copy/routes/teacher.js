const express = require("express");

const router = express.Router();


const teacherController =
require("../controllers/teacherController");



// ======================
// ADMIN TEACHER MANAGEMENT
// ======================


// Get Teachers

router.get(
"/teachers-data",
teacherController.getTeachers
);



// Add Teacher

router.post(
"/add-teacher",
teacherController.addTeacher
);



// Delete Teacher

router.delete(
"/teachers/:id",
teacherController.deleteTeacher
);


// Teacher Students

router.get(
"/teacher-students",
teacherController.getTeacherStudents
);



// ======================
// TEACHER DASHBOARD
// ======================


// Teacher Stats

router.get(
"/teacher-stats",
teacherController.getTeacherStats
);



// Teacher Students

router.get(
"/teacher-students",
teacherController.getTeacherStudents
);



// Teacher Courses

router.get(
"/teacher-courses",
teacherController.getTeacherCourses
);



module.exports = router;