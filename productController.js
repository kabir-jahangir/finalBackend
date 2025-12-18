const { promises } = require('dns');
const generateSlug = require('../helpers/slugGenerator');
const authModel = require('../models/authModel')
const categoryModel = require('../models/categoryModel');
const productModel = require('../models/productModel');
const cloudinary = require('cloudinary').v2
const fs = require('fs')

   // Configuration
    cloudinary.config({ 
        cloud_name: 'dbkxffshw', 
        api_key: '312186853178578', 
        api_secret: 'Y-HrGbAiLFDpKjIMnW7y0DXewcE' // Click 'View API Keys' above to copy your API secret
    });


// ===================================create product category

const add_category = async (req,res)=>{

    try{
        const {categoryName} =  req.body
        const existCategory = await categoryModel.findOne({categoryName})
        if(existCategory) return res.status(400).send('category already exists')

     const categoryImage = await cloudinary.uploader
       .upload(
          req.file.path, {
               public_id: Date.now(),
           }
       )
       .catch((error) => {
           console.log(error);
       });

    const creatorUser = await authModel.findOne({email: req.user.email})
    // console.log(creatorUser)
     

    await new categoryModel({
        categoryName,
        categoryImage:categoryImage.url,
        creatorEmail:creatorUser.email,
        creatorName:creatorUser.userName
    }).save()

    res.send('catehory uploaded')
}

catch(err){
    res.send(err)
}


    }
   
// =============================create product category==========================

// ========================upload single product start=============================
const upload_product = async (req, res)=>{

    

    try{
        const {productTitle,productTag,productDescription,price,discountPercent,productCategory,stock,variant} = req.body
        // ==================discount price=====================
        const discountPrice = price - price*discountPercent/100
        // ==========slug generator============================
        const slug = generateSlug(productTitle)
        // ==============uploading thumbnail image 
        const thumbnailImage = await cloudinary.uploader.upload(req.files.mainImage[0].path, {public_id:Date.now(),folder:'thumbnails'})
        fs.unlink(req.files.mainImage[0].path, (err)=>{console.log(err)})
        // ==================subImage==================
        const subImage =await Promise.all(
          req.files.subImage.map(async(item)=>{
        const cloudinaryItem =  await cloudinary.uploader.upload(item.path, {public_id:Date.now(),folder:'subImage'})
        // console.log(cloudinaryItem.url)
         fs.unlink(item.path,(err)=>{
            console.log(err)
        })
        return cloudinaryItem.url
       
        })  
        
        ) 
      
        await new productModel({
            productTitle,
            productTag,
            productDescription,
            price,
            discountPercent,
            productCategory,
            stock,
            variant:JSON.parse(variant),
            discountPrice,
            slug,
            thumbnailImage:thumbnailImage.url,
            subImage


        }).save()
        res.send('Product upload successful')

    }catch(err){
        console.log(err)
    }
  

}

// ============================update product========================

const update_product = async (req,res)=>{
  const { productTitle,
            productTag,
            productDescription,
            price,
            discountPercent,
            productCategory,
            stock,
            variant,
            discountPrice,slug} = req.body
  const existProduct = await productModel.findOne({slug})
  if(!existProduct) return res.status(400).send('product not found')



     // ==============uploading thumbnail image 
        const thumbnailImage = await cloudinary.uploader.upload(req.files.mainImage[0].path, {public_id:Date.now(),folder:'thumbnails'})
        fs.unlink(req.files.mainImage[0].path, (err)=>{console.log(err)})
        // ==================subImage==================
        if(req.files.subImage){
        var subImage =await Promise.all(
          req.files.subImage.map(async(item)=>{
        const cloudinaryItem =  await cloudinary.uploader.upload(item.path, {public_id:Date.now(),folder:'subImage'})
    
         fs.unlink(item.path,(err)=>{
            console.log(err)
        })
        return cloudinaryItem.url
       
        })  
        
        ) }



    // ===============upload product==================
    if(productTitle) existProduct.productTitle = productTitle


    if(productTitle) existProduct.slug = generateSlug(productTitle)

    if(productTag) existProduct.productTag = productTag

    if(productDescription) existProduct.productDescription = productDescription

    if(price) existProduct.price = price

    if(discountPercent) existProduct.discountPercent = discountPercent

     if(discountPrice) existProduct.discountPrice = price - price*discountPercent/100

    if(productCategory) existProduct.productCategory = productCategory

    if(stock) existProduct.stock = stock

    if(variant) existProduct.variant = JSON.parse(variant)

    if(thumbnailImage) existProduct.thumbnailImage = thumbnailImage.url

    if(subImage) existProduct.subImage= subImage.url

   await existProduct.save()

 
 
    res.status(200).send('product updated')
}




// ================================get single product==============
const get_single_product = async (req, res)=>{
   
    const {productCategory} = req.params
    
    const existingProduct = await productModel.findOne({productCategory})
   

   if(!existingProduct)  res.status(404).send('Product not found')

   res.status(200).send(existingProduct)
}


// ================get all product==================

const get_all_product = async (req, res)=>{
    const {productLimit, searchProductName,pageNo} = req.query
    const limitNo = req.query.productLimit || 3

    let  searchProduct = {}

    const paginationPage = pageNo || 1
    const skipProduct = (paginationPage-1)*limitNo

    searchProductName && (searchProduct.title = {$regex:new RegExp(searchProductName,'i')})



    const productPage = await productModel.find(searchProduct)

    const totalPage = productPage.length/limitNo

    const allProduct = await productModel.find().limit(limitNo).skip(skipProduct)

  
    res.send(Math.ceil(totalPage))
}




module.exports = {add_category, upload_product,update_product, get_single_product,get_all_product}