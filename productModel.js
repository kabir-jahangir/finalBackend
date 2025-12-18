const mongoose = require('mongoose')
const productSchema = new mongoose.Schema({
   productTitle:{
    type:String,
    required:true
   },
   productTag:{
    type:String,
    default:null
   },
   thumbnailImage:{
    type:String,
    required:true
   },
   subImage:[],
   productDescription:{
    type:String,
    required:true
   },
   price:{
    type:String,
    required:true
   },

   discountPrice:{
    type:Number,
    default:null
   },
   discountPercent:{
    type:String,
    default:null
   },
   slug:{
    type:String,
    required:true
   },
   productCategory:{
    type: mongoose.Schema.ObjectId,
    required:true
   },
   stock:{
    type: String,
    required:true
   },
   variant:[
    {
        variantName:{type:String, default:null, enum:['color','size']},
        variantValue:[],
        additionalPrice:{type:String, default:null}
    }
   ]

})



module.exports = mongoose.model('product', productSchema )