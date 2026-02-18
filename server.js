import express from 'express';
import dotenv from "dotenv";
import color from 'colors'
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoute from "./routes/authRoutes.js";
import { requireSignIn ,isAdmin} from "./middlewares/authMiddleware.js";
import cors from "cors";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoute.js"
// import bodyParser   from 'body-parser'
const app=express();

// Env Config
dotenv.config();

// Connect Databse
connectDB()

// Middleware  
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

app.get("/",(req,res)=>{    
    res.send({
        message:"Welcome to the App"
    })
})

app.get("/test",requireSignIn,isAdmin,(req,res)=>{    
    res.send({
        message:"Protected routes called"
    })
})
app.use('/api/v1/auth',authRoute)
app.use('/api/v1/category',categoryRoutes)
app.use('/api/v1/products',productRoutes)


// Port Config here
const PORT= process.env.PORT || 8200;

// Listener
 app.listen(PORT,()=>{
   console.log(
    `Server Running on ${process.env.DEV_MODE} mode on port ${PORT}`.bgMagenta
      .white
  );
 })