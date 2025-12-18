const express = require('express')
const { registrationController, otpVerification, resendOtp, loginController } = require('../../controllers/authController')
const authRoute = express.Router()

authRoute.post('/registration', registrationController)
authRoute.post('/otpVerification', otpVerification)
authRoute.post('/resendOtp', resendOtp)
authRoute.post('/login',loginController)

module.exports = authRoute