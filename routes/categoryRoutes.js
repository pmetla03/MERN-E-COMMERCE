import  express  from "express";
import { requireSignIn } from "../middlewares/authMiddleware.js";
import { isAdmin } from "../middlewares/authMiddleware.js";
import categorycontroller from "../controller/categorycontroller.js";
const router = express.Router();

//routing
//REGISTER || METHOD POST
router.post("/add-category",requireSignIn, isAdmin,categorycontroller.createCategoryController);
router.put("/update-category/:id",requireSignIn, isAdmin,categorycontroller.updateCategory);
router.delete("/delete-category/:_id",categorycontroller.deleteCategory);

router.get("/get-single/:slug",categorycontroller.getSingleCategories);
router.get("/all-category",categorycontroller.getAllCategories);

// router.post("/login", registerController.loginController);
// router.post("/forgot-password", registerController.forgotPasswordController);




// module.exports  = router;
export default router
