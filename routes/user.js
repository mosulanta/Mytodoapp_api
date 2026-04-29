const express = require('express');
const router = express.Router();
const prisma = require('../helper/prisma');
const argon = require("argon2");


const authProtect = require("../middleware/auth");
const adminProtect = require("../middleware/authAdmin");
const bcrypt = require('bcryptjs'); // for password hashing



const userSchema = require("../joischema/userSchema");



router.post("/register", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // input validation
    const valResult = userSchema.userVal.validate(req.body, { 
         abortEarly: false,
         });

         
    //password complexity validation
    const pwdResult = userSchema.pwdVal.validate(req.body.password);

    if (valResult.error) return res.status(400).json({ message: valResult.error.details });

    const user = await prisma.user.findUnique({
         where:{
             email: email
  }
  });

    if (user) {
    return res.status(400).json({ message: "user already exists" });
   }


    // hash password
    const hashedPassword = await argon.hash(password);

    //check if user already exists in the database
 const existingUser = await prisma.user.findFirst({ 
      where: {
        email: email,
      },
    });

    if (existingUser) {
      return res.status(400).json({ message: "user already exists" });
    }

    const newUser = await prisma.user.create({
      data:{
        email:email,
        password:hashedPassword,
      }
    })

   //create a profile for the user
      const userProfile = await prisma.profile.create({
        data: {
          userId: newUser.id, // link profile to the user using userId
        },
      });
      return res.status(200).json({ message: "user registered"});
      
    
  } catch (error) {
    next(error);
  }
  
});



router.get("/all", [authProtect, adminProtect], async (req, res, next) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        email: true,
        isAdmin: true,
      },
    });
    return res.status(200).json({ users });
  } catch (error) {
    next(error);
  }
});


module.exports = router;