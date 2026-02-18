import  express  from "express";
import registerController from "../controller/authController.js";
import { requireSignIn } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/authMiddleware.js";
const router = express.Router();

//routing
//REGISTER || METHOD POST
router.post("/register", registerController.registerController);
router.post("/login", registerController.loginController);
router.post("/forgot-password", registerController.forgotPasswordController);
router.put("/update-profile", registerController.updateProfileController);

// protected route
router.get("/user-auth",requireSignIn,(req,res)=>{
    res.status(200).send({ok:true})
})
// protected route for admin
router.get("/admin-auth",isAdmin,(req,res)=>{
    res.status(200).send({ok:true})
})
// protected route
router.get("/orders",requireSignIn,registerController.getOrdersController)

// get all orders
router.get("/all-orders",requireSignIn,isAdmin,registerController.getAllOrdersController)


//change order status
router.put("/order-status/:orderId",requireSignIn,isAdmin,registerController.orderStatusController)
// module.exports  = router;
export default router
