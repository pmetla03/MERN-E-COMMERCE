import productModel from "../models/ProductModel.js";
import fs from "fs";
import slugify from "slugify";
import CatagoriesModels from "../models/CatagoriesModels.js";
import braintree from "braintree";
import OrderModel from "../models/OrderModel.js";

import dotenv from "dotenv";
// Env Config
dotenv.config();
// Payment gateway
var gateway = new braintree.BraintreeGateway({
  environment: braintree.Environment.Sandbox,
  merchantId:process.env.BRAINTREE_MARCHEN_ID,
  publicKey: process.env.BRAINTREE_PUBLIC_KEY,
  privateKey: process.env.BRAINTREE_PRIVATE_KEY,
});

  async function addProduct (req, res) {
    try {
    
      const {name,slug,description,price,category,quantity} =req.fields; // contains non-file fields
      const {photo} = req.files; 
      //validations
      if (photo && photo.size>1000000) {
        return res.status(201).send({  success: false,
          status:201,message: "Product photo is Required and should be less then 1-mb" });
      }
      if (!name) {
        return res.status(201).send({  success: false,
          status:201,message: "Product name is Required" });
      }
      if (!description) {
        return res.status(201).send({  success: false,
          status:201,message: "Product description is Required" });
      }
      if (!price) {
        return res.status(201).send({  success: false,
          status:201,message: "Product price is Required" });
      }
      if (!category) {
        return res.status(201).send({  success: false,
          status:201,message: "Product category is Required" });
      }
      
      if (!quantity) {
        return res.status(201).send({  success: false,
          status:201,message: "Product quantity is Required" });
          
      }
     
      //check Product
      const existingProduct = await productModel.findOne({ name });
      //existing Product
      if (existingProduct) {
        return res.status(201).send({
          success: false,
          status:201,
          message: "Product Already Exist",
        });
      }
      // create new Product
      const productData = await new productModel({...req.fields,slug:slugify(name)});
      if(photo){
        productData.photo.data=fs.readFileSync(photo.path);
        productData.photo.contentType=photo.type;
      }
      await productData.save()
      res.status(200).send({
        success: true,
        status:200,
        message: "Product Created Successfully",
        productData,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: true,
        status:500,
        message: "Error in Product",
        error,
      });
    }
  };

  async function getAllProducts(req,res){
    try {
      
      const products=await productModel.find({}).select('-photo').populate('category').limit(12).sort({createdAt:-1})
      if(products){
        res.status(200).send({
          success:true,
          totalProducts:products.length,
          status:200,
          products
        })
      }else{
        res.status(201).send({
          success:false,
          status:201,
          message:"Product Not Found"
        })
      }
    } catch (error) {
      console.log(error);
      res.status(500).send({
        error,
        success:false,
        message:"Error while getting all Product"
      })
    }
  };

  async function getSingleProductBySlug(req,res){
      try {
        console.log("req.params",req.params);
          const product=await productModel.findOne({slug:req.params.slug}).select('-photo').populate('category')
        if(product){
          res.status(200).send({
            success:true,
            status:200,
            product
          })
        }else{
          res.status(201).send({
            success:false,
            status:201,
            message:"Product Not Found"
          })
        }
      } catch (error) {
        console.log(error);
        res.status(500).send({
          error,
          success:false,
          message:"Error while getting single product"
        })
      }
  };

  async function getProductPhoto(req,res){
    try {
      
      const products=await productModel.findById(req.params.pid).select('photo')
      if(products.photo.data){
        res.set('Content-type',products.photo.contentType)
        res.status(200).send(products.photo.data)
      }else{
        res.status(201).send({
          success:false,
          status:201,
          message:"Product Not Found"
        })
      }
    } catch (error) {
      console.log(error);
      res.status(500).send({
        error,
        success:false,
        message:"Error while getting product photo"
      })
    }
  };

  async function deleteProduct (req, res) {
      try {
      
        const { id } = req.params;        
        const existingProduct  = await productModel.findOne( id);      
       
        if (existingProduct) {
        const result=await new productModel.findByIdAndDelete(id).select('-photo');
        return res.status(200).send({
          success: true,
          status:200,
          message: "Product Deleted Successfully",
          result,
        });        
        }else{
          return res.status(201).send({
            success: false,
            status:201,
            message: "Product Not Exist",
          });
        }
      
      } catch (error) {
        return res.status(500).send({
          success: true,
          status:500,
          message: "Error in Product Delete",
          error,
        });
      }
  }
  async function updateProduct (req, res) {
    try {
    
      const {name,slug,description,price,category,quantity} =req.fields; // contains non-file fields
      const {photo} = req.files; 
      //validations
      if (photo && photo.size>1000000) {
        return res.status(201).send({  success: false,
          status:201,message: "Product photo is Required and should be less then 1-mb" });
      }
      if (!name) {
        return res.status(201).send({  success: false,
          status:201,message: "Product name is Required" });
      }
      if (!description) {
        return res.status(201).send({  success: false,
          status:201,message: "Product description is Required" });
      }
      if (!price) {
        return res.status(201).send({  success: false,
          status:201,message: "Product price is Required" });
      }
      if (!category) {
        return res.status(201).send({  success: false,
          status:201,message: "Product category is Required" });
      }
      
      if (!quantity) {
        return res.status(201).send({  success: false,
          status:201,message: "Product quantity is Required" });
          
      }
    
      
      // //check Product
      // const existingProduct = await productModel.findOne({ name });
      // //existing Product
      // if (existingProduct) {
      //   return res.status(201).send({
      //     success: false,
      //     status:201,
      //     message: "Product Already Exist",
      //   });
      // }
     
      // const productData = await new productModel({...req.fields,slug:slugify(name)});
      const productData = await productModel.findByIdAndUpdate(req.params.id,{...req.fields,slug:slugify(name)},{new:true});
      if(photo){
        productData.photo.data=fs.readFileSync(photo.path);
        productData.photo.contentType=photo.type;
      }
      await productData.save()
      res.status(200).send({
        success: true,
        status:200,
        message: "Product Updated Successfully",
        productData,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: true,
        status:500,
        message: "Error in Product",
        error,
      });
    }
  };
 async function productFilter(req,res){
  try {
    const {checked,radio}=req.body;
    let args={};
    if(checked.length>0)  args.category=checked
    if(radio.length)  args.price={$gte:radio[0],$lte:radio[1]}
    console.log("args",args)
    const products=await productModel.find(args);
    res.status(200).send({
      success: true,
      status:200,
      products,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in while filtering product",
        error,
      });
  }
 }
 async function productCount(req,res){
  try {
   
    const total=await productModel.find({}).estimatedDocumentCount();
    res.status(200).send({
      success: true,
      status:200,
      total,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in product count",
        error,
      });
  }
 }
 async function productListPerPage(req,res){
  try {
    const perPage=6;
    const page=req.params.page ? req.params.page : 1;
    const products=await productModel.find({})
                 .select("-photo")
                 .skip((page-1)*perPage)
                 .limit(perPage)
                 .sort({createdAt:-1});

    res.status(200).send({
      success: true,
      status:200,
      products,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in per page product ctrl",
        error,
      });
  }
 }
 async function searchProduct(req,res){
  try {
    
    const {keyword}=req.params
    const products=await productModel.find({
            $or:[
              {name:{$regex: keyword,$options:"i"}},
              {description:{$regex: keyword,$options:"i"}}
            ]
            })
                 .select("-photo")
                //  .skip((page-1)*perPage)
                //  .limit(perPage)
                //  .sort({createdAt:-1});

    res.status(200).send({
      success: true,
      status:200,
      products,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in per page product ctrl",
        error,
      });
  }
 }
 
 async function similarProduct(req,res){

  try {
    
    const {pid,cid}=req.params
    const products=await productModel.find(
              {category:cid,
                _id:{$ne:pid}
              }
                ).select("-photo").populate('category')
                //  .skip((page-1)*perPage)
                 .limit(3)
                //  .sort({createdAt:-1});

    res.status(200).send({
      success: true,
      status:200,
      products,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in per page product ctrl",
        error,
      });
  }

 }


 async function getProductByCategory(req,res){
  try {
    
    const category=await CatagoriesModels.findOne({slug:req.params.slug})
    const products=await productModel.find({category:category._id}).populate('category')          

    res.status(200).send({
      success: true,
      status:200,
      category,
      products,
    });
  } catch (error) {
    console.log(error);
      res.status(400).send({
        success: true,
        status:40,
        message: "Error in per page product ctrl",
        error,
      });
  }
 }
  
 async function getBrainTreeToken(req,res){
  try {
    gateway.clientToken.generate({},function(err,result){
      if(err){
        res.status(500).send({
          success: true,
          status:500,
          message: "Error in braintree token",
          err,
        });
      }else{
        res.send(result);
      }
      })
  } catch (error) {
    console.log(error)
  }
 }
 async function braintreePayment(req,res){
  try {
    const {cart,nonce}=req.body
    var total=0;
    cart.map((t)=> {total +=t.price});
    let newTransaction=gateway.transaction.sale({
      amount:total,
      paymentMethodNonce:nonce,
      options:{
        submitForSettlement:true
      }
    },function(err,result){
      if(result){
        const order=new OrderModel({
          product:cart,
          cartItems:cart,
          payment:result,
          buyer:req.user._id,
          paymentMode:"BY CARD",
          paymentAmount:total

        }).save()
        res.json({ok:true})
      }else{
        res.status(500).send({
          success: true,
          status:500,
          message: "Error in braintree payment",
          error,
        });
      }
    }
    )
   
   
  } catch (error) {
    console.log(error)
  }
 }

 async function placeOrder(req,res){
  try {
    const {cart}=req.body;
    var total=0;
    cart.map((t)=> {total +=t.price});
    const order=new OrderModel({
      product:cart,
      cartItems:cart,
      payment:{success:"pending"},
      buyer:req.user._id,
      paymentMode:"COD",
      paymentAmount:total

    }).save()
    res.json({ok:true})
  } catch (error) {
    res.status(500).send({
      success: true,
      status:500,
      message: "Error in place order",
      error,
    });
  }
 }
export default { 
  updateProduct:updateProduct, 
    addProduct:addProduct,
    getAllProducts:getAllProducts,
    getSingleProductBySlug:getSingleProductBySlug,
    getProductPhoto:getProductPhoto,
    deleteProducts:deleteProduct,
    productFilter:productFilter,
    productCount:productCount,
    productListPerPage:productListPerPage,
    searchProduct:searchProduct,
    similarProduct:similarProduct,
    getProductByCategory:getProductByCategory,
    getBrainTreeToken:getBrainTreeToken,
    braintreePayment:braintreePayment,
    placeOrder:placeOrder
};