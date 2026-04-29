const express = require("express");
const router = express.Router();
const prisma = require("../helper/prisma");
const argon = require("argon2");
const jwt = require("jsonwebtoken");
const config = require("config");

const appSecret = config.get("appSecret");



const userSchema = require("../joischema/userSchema");



//login a user
router.post("/", async (req, res, next) => {
  try {
    //user validation of inputs using Joi
    const valResult = userSchema.userVal.validate(req.body, {
      abortEarly: false,
    });

    if (valResult.error) {
      return res.status(400).json({ message: valResult.error.details });
    }
    const { email, password } = req.body;

    //check if the user is on the databse
    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    
    
    if (!user) {
      return res.status(400).json({ message: "User not found error" });
    }

    //check if the password is correct
    const isPasswordValid = await argon.verify(user.password, password);

    if (!isPasswordValid) {
      return res.status(400).json({ message: "Password Auth error" });
    }

    //create a token for the user
    const payload = {
      sub: user.id,
      email: user.email,
      isAdmin: user.isAdmin,
    };

    const jwtOptions = { expiresIn: 3600 };

    const token = await jwt.sign(payload, appSecret, jwtOptions);

    //send token to the client
    return res.status(200).json({ token: token });
  } catch (error) {
    next(error);
  }
});

module.exports = router;