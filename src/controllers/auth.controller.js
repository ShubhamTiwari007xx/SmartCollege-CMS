import bcrypt from "bcrypt";
import prisma from "../config/db.js"
import jwt from "jsonwebtoken";
import {v4 as uuidv4} from "uuid"

export async function register(req,res){
   const {username , password ,role } = req.body;

   if(typeof username !== 'string' || username?.trim()?.length < 3 ){
        return res.status(400).json({message: "Username is required and must be at least 3 characters long"})
   }

   try{
    const hashedPass = bcrypt.hashSync(password,10);
    const User = await prisma.user.create({
        data:{
            id : uuidv4(),
            username : username.trim(),
            password :  hashedPass,
            role : role
        }
     })
     const token = jwt.sign ({id : User.id ,username : User.username , role : User.role},process.env.JWT_SECRET , {expiresIn : '1d'})

     res.cookie("token" , token , {
        httpOnly : true,
        maxAge : 24 * 60 * 24 * 1000
     }) 

     res.status(201).json({message:"User registered successfully" , token , User})

   }
   catch(error){
    console.log(error)
   }
}

export  async function login (req ,res){
    const {username , password} = req.body

    try{
        const User = await prisma.user.findFirst({
            where:   {username: username.trim()}
        })
        if (!User) {
      return res.status(400).json({ message: 'Invalid username' })

    }
    const passwordVerified = bcrypt.compareSync(password, User.password);
    if (!passwordVerified) {
      return res.status(401).json({ message: 'Invalid password' });

    }
    const token = jwt.sign ({id : User.id, username : User.username , role : User.role},process.env.JWT_SECRET  , {expiresIn : '1d'})

    res.cookie("token" , token , {
        httpOnly : true,
        secure : true,
        maxAge : 24 * 60 * 24 * 1000
    }) 

    res.status(201).json({message:"User logged in successfully" , token , User})

    }catch (err){
        console.log(err)
      res.status(401).json({ message: 'Internal server error' });
    }}


export async function logout(req, res) {
    try {
        // To logout in a JWT/Cookie based system, you simply tell the browser to delete the cookie
        res.clearCookie("token");
        res.status(200).json({ message: "User logged out successfully" });
    } catch (err) {
        res.status(500).json({ message: "Internal server error" });
    }
}

