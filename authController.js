const { emailRegex, passwordRegex } = require("../helpers/allRegex")
const bcrypt = require('bcrypt');
const authModel = require("../models/authModel");
const {generateOTP, threeMinutesLater} = require("../helpers/randomNum");
const saltRounds = 10;
const jwt = require('jsonwebtoken');

const sendMail = require("../helpers/mailSender");
const { otpVerificationTemplate } = require("../helpers/htmlTemps");











// ===========registration
const registrationController = async  (req,res)=>{
   const {userName, email, password, phone, address,avatar,userRole} = req.body
//    ===========validation of registration
   if(!userName|| !email || !password || !phone || !address) return res.status(404).send('Invalid Data')
   if(!emailRegex.test(email) || !passwordRegex.test(password)) return res.status(401).send('userEmail or password is Data')

   const existUser = await authModel.findOne({email})
   if(existUser) return res.status(406).send('user already exists')
   //  let avatar = ''
   //  if(gender == 'female') avatar = 'https://img.freepik.com/premium-vector/avatar-profile-icon-flat-style-female-user-profile-vector-illustration-isolated-background-women-profile-sign-business-concept_157943-38866.jpg'
   //  if(gender == 'male') avatar = 'https://img.freepik.com/premium-vector/man-avatar-profile-picture-isolated-background-avatar-profile-picture-man_1293239-4841.jpg'
    
    const hashPassword = await bcrypt.hash(password , saltRounds)
    let otp = generateOTP()
   const saveUser = await new authModel({
        userName:userName.trim(),
        email,
        password:hashPassword,
        phone,
        address,
        avatar,
        userRole,
        otp,
        otpExpireTime:threeMinutesLater()
    })
    saveUser.save()
    .then(()=>{
      const userInfo = {
         "userId": saveUser.id,
         "userName": saveUser.userName,
         "email": saveUser.email,
         "avatar": saveUser.avatar,
         "phone": saveUser.gender,
         "userName": saveUser.userName
      }









       res.status(201).send('account created successfully!!! and otp send to user email')
        sendMail(email, otpVerificationTemplate(userName,otp))
              
    })




    
    
}

// =================otp verification
const otpVerification = async (req,res)=>{
 const {otp}= req.body
 const existOtp = await authModel.findOne({otp})
 if(!existOtp) return res.status(401).send('otp is not valid')
   if(existOtp.otpExpireTime<Date.now()) return res.status(401).send("otp expired")
      existOtp.isVerified = true
      existOtp.otp = null
      existOtp.otpExpireTime = null
      existOtp.save()


      res.send(existOtp)
}

// ===============resend otp
const resendOtp = async (req, res)=>{
   const {email} = req.body

   const existUser = await authModel.findOne({email})

   if (!existUser) return res.status(404).send('User does not exists pls register')
   const otp = generateOTP()

   existUser.otp = otp
   existUser.isVerified = false
   existUser.otp = otp
   existUser.otpExpireTime = threeMinutesLater()
   existUser.save()

   .then(()=>{
       sendMail(email, otpVerificationTemplate(existUser.userName,otp))
       res.send('otp send')

   })
   }


// =======================login


   const loginController = async (req,res)=>{

   const { email, password} = req.body
   //    ===========validation of registration
   if( !email || !password) return res.status(404).send('Invalid Data')
   if(!emailRegex.test(email) || !passwordRegex.test(password)) return res.status(401).send('userEmail or password is Data')

   const existUser = await authModel.find({email})
   if(!existUser) return res.status(404).send('User Not Found please register')
   if(existUser[0].isVerified === false) return res.status(401).send('User email is not verified')


      // ================check the password with bcrypt
      const bcryptPassword = await bcrypt.compare(password, existUser[0].password)
       if(!bcryptPassword) return res.status(401).send('Password wrong')

         const token = jwt.sign({ email: existUser[0].email , role:existUser[0].userRole}, process.env.jwtSecret, {expiresIn:"1d"});
         const userInfo = await authModel.find({email}).select('-password')

      //        const userInfo = {
      //    "userId": existUser.id,
      //    "userName": existUser.userName,
      //    "email": existUser.email,
      //    "avatar": existUser.avatar,
      //    "phone": existUser.gender,
      //    "address":existUser.address,
      //    "userName": existUser.userName,
      //    "userRole":existUser.userRole
      // }
         res.status(200).send({userData:userInfo,accessToken:token})
         res.status(200).send('login success!!!')

   }

  



module.exports = { registrationController,otpVerification,resendOtp, loginController}