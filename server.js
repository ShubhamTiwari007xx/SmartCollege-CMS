import express from "express";
import path from "path";
import {fileURLToPath} from "url";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/auth.routes.js";
import jwt from "jsonwebtoken";
import courseRoutes from "./src/routes/course.routes.js";
// import enrollmentRoutes from "./src/routes/enrollment.routes.js";
import {authenticateToken} from "./src/utils/jwt.js";

dotenv.config();
const app = express();
const port = 3000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));

app.use(cookieParser());
app.use(express.json());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'public'));
app.use(express.static(path.join(__dirname, "public")));

app.get('/',(req,res)=>{
  const token = req.cookies.token;
  let loggedUser = {username: "Guest"}
   if(token){
    try{
      const decoded = jwt.verify(token,process.env.JWT_SECRET);
      loggedUser = {username: decoded.username}
    }catch(err){
      console.log(err);
      res.clearCookie("token");
    }
  }
   res.render('index' , {User: loggedUser});
})

app.use('/auth', authRoutes);
app.use('/course', courseRoutes);
// app.use('/enrollment', enrollmentRoutes);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});


//npm i pg
//npm i prisma