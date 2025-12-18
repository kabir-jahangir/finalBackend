const mongoose = require('mongoose')
const dbConnection = ()=>{
    mongoose.connect(process.env.dbLink)
    .then(()=>console.log('db connected'))
    .catch(err=>console.log(err))
    console.log(process.env.dbLink)
}
module.exports = dbConnection