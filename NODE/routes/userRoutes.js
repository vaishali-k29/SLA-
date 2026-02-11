const express = require("express");
const UserRegister = require("../controllers/userController");

const router = express.Router();

router.post("/register", UserRegister);

module.exports = router;
