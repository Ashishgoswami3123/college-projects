const express = require("express");

const router = express.Router();


const authController =
require("../controllers/authController");



// Signup API

router.post(
"/signup",
authController.signup
);



// Login API

router.post(
"/login",
authController.login
);



module.exports = router;