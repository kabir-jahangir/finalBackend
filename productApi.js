const express = require('express')
const productRoute = express.Router()
const {add_category, upload_product, update_product, get_single_product, get_all_product} = require('../../controllers/productController')
const multer = require('multer')
const jwtVerification = require('../../middlewares/tokenVerification')
const upload = multer({dest:'uploads/'})
const uploadMiddleware = upload.fields([{ name: 'mainImage', maxCount: 1 }, { name: 'subImage', maxCount: 8 }])


productRoute.post('/addCategory',jwtVerification,  upload.single('categoryImage'), add_category)
productRoute.post('/uploadProduct' ,jwtVerification,uploadMiddleware, upload_product)
productRoute.post('/updateProduct',jwtVerification,uploadMiddleware, update_product)
productRoute.get('/getSingleProduct/:productCategory', get_single_product)
productRoute.get('/getAllProduct', get_all_product)

module.exports = productRoute

