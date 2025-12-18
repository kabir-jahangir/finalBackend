const jwt= require("jsonwebtoken")

const jwtVerification =  (req,res,next)=>{

    try{


  const accesstoken = req.headers.authorization
  if(!accesstoken) return res.status(401).send("Accesstoken not found")
   jwt.verify(accesstoken, process.env.jwtSecret, (err, decoded)=>{
    if(err) return res.status(401).send('invalid token')

    req.user = decoded
      
    next()

   })

    }

    catch(err){
        console.log(err)
        res.status(501).send('Internal Server Error')
    }
  

}
module.exports = jwtVerification