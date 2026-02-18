

import userModel from "../models/userModels.js";
import orderModel from "../models/OrderModel.js"
import color from 'colors'
import { comparePassword, hashPassword } from "./../helpers/authHelper.js";
import JWT from "jsonwebtoken";

async function registerController  (req, res) {
  try {
    const { name, email, password, phone, address, answer,role } = req.body;
   
    //validations
    if (!name) {
      return res.status(201).send({  success: false,
        status:201,message: "Name is Required" });
    }
    if (!email) {
      return res.status(201).send({ success: false,
        status:201, message: "Email is Required" });
    }
    if (!password) {
      return res.status(201).send({ success: false,
        status:201, message: "Password is Required" });
    }
    if (!phone) {
      return res.status(201).send({  success: false,
        status:201,message: "Phone no is Required" });
    }
    if (!address) {
      return res.status(201).send({  success: false,
        status:201,message: "Address is Required" });
    }
    if (!answer) {
      return res.status(201).send({ success: false,
        status:201, message: "Answer is Required" });
    }
    //check user
    const existingUser = await userModel.findOne({ email });
    //existingUser user
    if (existingUser) {
      return res.status(201).send({
        success: false,
        status:201,
        message: "Already Register please login",
      });
    }
    // register user
    const hashedPassword = await hashPassword(password);
       const user = await new userModel({
      name,
      email,
      phone,
      address,
      password: hashedPassword,
      answer,
    }).save();

    res.status(200).send({
      success: true,
      status:200,
      message: "User Register Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: true,
      status:500,
      message: "Error in Registration",
      error,
    });
  }
};

// //POST LOGIN
export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    //validation
    if (!email || !password) {
      return res.status(404).send({
        success: false,
        message: "Invalid email or password",
      });
    }
    //check user
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).send({
        success: false,
        message: "Email is not registered",
      });
    }
    const match = await comparePassword(password, user.password);
    if (!match) {
      return res.status(200).send({
        success: false,
        message: "Invalid Password",
      });
    }
    //token
    const token = await JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).send({
      success: true,
      message: "login successfully",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in login",
      error,
    });
  }
};

// //forgotPasswordController

export const forgotPasswordController = async (req, res) => {
  try {
    
    const { email, answer, newPassword } = req.body;
    if (!email) {
      return res.status(400).send({status:400, message: "Email is required" });
    }
    if (!answer) {
      return res.status(400).send({ status:400, message: "answer is required" });
    } 
    if (!newPassword) {
      return res.status(400).send({ status:400, message: "New Password is required" });
    }
    //check
    const user = await userModel.findOne({ email, answer });
    //validation
    if (!user) {
      return res.status(201).send({
        success: false,
        status:201, 
        message: "Wrong Email Or Answer",
      });
    }
    const hashed = await hashPassword(newPassword);
    await userModel.findByIdAndUpdate(user._id, { password: hashed });
    return res.status(200).send({
      success: true,
      status:200, 
      message: "Password Reset Successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Something went wrong",
      error,
    });
  }
};

// //test controller
// export const testController = (req, res) => {
//   try {
//     res.send("Protected Routes");
//   } catch (error) {
//     console.log(error);
//     res.send({ error });
//   }
// };

// //update profile
export const updateProfileController = async (req, res) => {
  try {
    const { name, email, password, address, phone ,_id} = req.body;
    const user = await userModel.findById(_id);
   
    //password
    if (password && password.length < 6) {
      return res.json({ error: "Password is required and 6 character long" });
    }
    const hashedPassword = password ? await hashPassword(password) : undefined;
    const updatedUser = await userModel.findByIdAndUpdate(
      _id,
      {
        name: name || user.name,
        password: hashedPassword || user.password,
        phone: phone || user.phone,
        address: address || user.address,
      },
      { new: true }
    );
    res.status(200).send({
      success: true,
      status:200,
      message: "Profile Updated SUccessfully",
      updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(400).send({
      success: false,
      status:201,
      message: "Error WHile Update profile",
      error,
    });
  }
};

//orders
export const getOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({ buyer: req.user._id })
      .populate("product", "-photo")
      .populate("buyer", "name");
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Getting Orders",
      error,
    });
  }
};
//orders
export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({})
      .populate("product", "-photo")
      .populate("buyer", "name")
      .sort({ createdAt: "-1" });
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error WHile Getting Orders",
      error,
    });
  }
};

// //order status
export const orderStatusController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;
    const orders = await orderModel.findByIdAndUpdate(
      orderId,
      { status },
      { new: true }
    );
    res.json(orders);
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error While Updating Order",
      error,
    });
  }
};


export default {
    // loginController,
    // forgotPasswordController,
    // testController,
    updateProfileController,
    registerController:registerController,
    loginController:loginController,
    forgotPasswordController,
    orderStatusController,
    getAllOrdersController,
    getOrdersController:getOrdersController,
};