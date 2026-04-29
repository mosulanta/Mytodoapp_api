const express = require('express');
const router = express.Router();
const prisma = require("../helper/prisma");




//create category
router.post("/create", async (req, res, next) => {
  try {
    const {name, description} = req.body

    //create category on database
   const category = await prisma.category.create({
    data: {
        name,
        description,
    }
   });
  
   return res.status(201).json({ message: "category created successfully", category });

  } catch (error) {
    next(error)
  }
}
)




// Create a category
// router.post('/create', async (req, res) => {
//   const { name, description } = req.body;
//   try {
//     const category = await prisma.category.create({
//     data:  {
//          name,
//         description
//   }
//  });
//     res.json(category);
//   } catch (error) {
//     res.status(400).json({ error: error.message });
//   }
// });

// Get all categories
router.get('/all', async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      include: { todos: true }
    });

    res.json(categories);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;