import CatagoriesModels from "../models/CatagoriesModels.js";
import slugify from "slugify";
import color from 'colors'


async function createCategoryController (req, res) {
    try {
      const { name } = req.body;
     
      //validations
      if (!name) {
        return res.status(201).send({  success: false,
          status:201,message: "Name is Required" });
      }
     
      //check user
      const existingCategory = await CatagoriesModels.findOne({ name });
      //existingUser user
      if (existingCategory) {
        return res.status(201).send({
          success: false,
          status:201,
          message: "Category Already Exist",
        });
      }
      // create new category
         const categoryData = await new CatagoriesModels({
        name ,slug:slugify(name)     
      }).save();
  
      res.status(200).send({
        success: true,
        status:200,
        message: "Category Created Successfully",
        categoryData,
      });
    } catch (error) {
      console.log(error);
      res.status(500).send({
        success: true,
        status:500,
        message: "Error in Category",
        error,
      });
    }
  };
  async function getAllCategories(req,res){
  try {
    
    const category=await CatagoriesModels.find({})
    if(category){
      res.status(200).send({
        success:true,
        status:200,
        category
      })
    }else{
      res.status(201).send({
        success:false,
        status:201,
        message:"Category Not Found"
      })
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      error,
      success:false,
      message:"Error while getting all category"
    })
  }
  }
  async function updateCategory (req, res) {
    try {
      const { name } = req.body;
      const { id } = req.params;
     
      //validations
      if (!name) {
        return res.status(201).send({  success: false,
          status:201,message: "Name is Required" });
      }
     
      // create new category
      // const result=await  CatagoriesModels.findOneAndUpdate(id,{name,slug:slugify(name)},{new:true})
      const category = await CatagoriesModels.findByIdAndUpdate(
        id,
        { name, slug: slugify(name) },
        { new: true }
      );
     return res.status(200).send({
        success: true,
        status:200,
        message: "Category Updated Successfully",
        category,
      });
    } catch (error) {
      console.log(error);
      return res.status(500).send({
        success: true,
        status:500,
        message: "Error in Category Update",
        error,
      });
    }
  };
  async function getSingleCategories(req,res){
    try {
      console.log("req.params",req.params);
        const category=await CatagoriesModels.findOne({slug:req.params.slug})
      if(category){
        res.status(200).send({
          success:true,
          status:200,
          category
        })
      }else{
        res.status(201).send({
          success:false,
          status:201,
          message:"Category Not Found"
        })
      }
    } catch (error) {
      console.log(error);
      res.status(500).send({
        error,
        success:false,
        message:"Error while getting single category"
      })
    }
  }
    async function deleteCategory (req, res) {
      try {
       
        const { _id } = req.params;        
        const existingCategory = await CatagoriesModels.findOne({ _id });
       
        if (existingCategory) {
        const result=await CatagoriesModels.findByIdAndDelete({ _id })
           
        return res.status(200).send({
           success: true,
           status:200,
           message: "Category Deleted Successfully",
           result,
         });
         
        }else{
          return res.status(201).send({
            success: false,
            status:201,
            message: "Category Not Exist",
          });
        }
      
      } catch (error) {
        console.log(error);
        return res.status(500).send({
          success: true,
          status:500,
          message: "Error in Category Delete",
          error,
        });
      }
    };
export default {
  
    createCategoryController:createCategoryController,
    getAllCategories:getAllCategories,
    getSingleCategories:getSingleCategories,
    updateCategory:updateCategory,
    deleteCategory:deleteCategory
 
};