const express =require("express");
const router = express.Router();
const prisma = require("../helper/prisma")
const authProtect = require("../middleware/auth");

// authProtect is used to protect a route

router.put("/update", authProtect, async (req, res, next) => {
  try {
    const { fullName } = req.body
    const { sub, isAdmin } = req.user

  
    const profile = await prisma.profile.update({
  where: {
    userId: Number(sub)
  },
  data: {
    fullname: fullName   
  }
})

    return res.status(201).json({
      message: "profile updated successfully",
      profile
    })

  } catch (error) {
    next(error)
  }
})



module.exports = router;