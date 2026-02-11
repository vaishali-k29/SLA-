const express = require('express')
const router=  express.Router()
const authController = require('../controllers/authController')

const upload = require('../middleware/upload')

router.post('/userRegister',authController.UserRegister)
router.post('/userLogin',authController.UserLogin)

module.exports = router;