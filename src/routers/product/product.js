import express from 'express'
import productController from '../../controllers/product/productController.js'
import auth from '../../middleware/auth.js'

const routerProduct = express.Router()

routerProduct.post("/product", auth, productController.createProduct)

routerProduct.get("/product/:sku", auth, productController.getProduct)

routerProduct.get("/product", auth, productController.getProducts)

routerProduct.delete("/product/:sku", auth, productController.destroyProduct)

routerProduct.patch("/product/:sku", auth, productController.updateProduct)

export default routerProduct