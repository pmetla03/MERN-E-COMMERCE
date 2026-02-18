import  express  from "express";
import productController from "../controller/productController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/authMiddleware.js";
import formidable from "express-formidable"

const router = express.Router();

//routing
//| METHOD POST
// router.post("/create-product",formidable(),productController.addProduct);
router.post("/create-product",formidable(),requireSignIn, isAdmin, productController.addProduct);
router.put("/update-product/:id",formidable(),requireSignIn, isAdmin, productController.updateProduct);
router.delete("/delete-product/:id",requireSignIn, isAdmin,productController.deleteProducts);

router.get("/all-product", productController.getAllProducts);
router.get("/all-product/:slug",productController.getSingleProductBySlug);

// Fetch product photo
router.get("/product-photo/:pid",productController.getProductPhoto);
router.post("/product-filter",productController.productFilter);

// Product count
router.get("/product-count",productController.productCount);

// Product per page
router.get("/product-list/:page",productController.productListPerPage);
// search product
router.get("/search-product/:keyword",productController.searchProduct);

// Similar Product
router.get("/similar-product/:pid/:cid",productController.similarProduct);

// get product by categories Product
router.get("/product-category/:slug",productController.getProductByCategory);

//Payments routes
//Token
router.get('/braintree-token',productController.getBrainTreeToken)

//Payment
router.post('/braintree-payment',requireSignIn,productController.braintreePayment)

//Payment
router.post('/place-order',requireSignIn,productController.placeOrder)

// module.exports  = router;
export default router
