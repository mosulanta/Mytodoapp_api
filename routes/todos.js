const express = require('express');
const router = express.Router();
const prisma = require('../helper/prisma');
const authProtect = require('../middleware/auth');

// Create a todos
router.post('/create', authProtect, async (req, res,next) => {
  const { title, priceRequest, author, description, userId, categoryId, } = req.body;
  try {
    const todo = await prisma.todo.create({
      data: {
        title,
        description: description,   
        priceRequest:priceRequest,
        author: author,
        userId: Number(userId),
        categoryId: Number(categoryId),
      },
    });
  if (!todo) {
      return res.status(400).json({ message: "todo not created" });
    }

    return res.status(201).json({
      message: "Todo created successfully",
      todo
    });

  } catch (error) {
    next(error);
  }

});




// Update a todo
// Update a todo (ID from body)
router.put('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: req.body // 
    });

    return res.status(200).json({
      message: "Todo updated successfully",
      updatedTodo
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});


//  GET ALL TODOS
router.get('/alltodos', authProtect, async (req, res) => {
  try {
    const todos = await prisma.todo.findMany();

    return res.status(200).json(todos);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});


//get one todo
router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    const todo = await prisma.todo.findUnique({
      where: { id }
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found"
      });
    }

    return res.status(200).json(todo);

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});
       






// Delete a todo
router.delete('/:id', async (req, res) => {
  try {
    const id = Number(req.params.id);

    await prisma.todo.delete({
      where: { id }
    });

    return res.status(200).json({
      message: "Todo deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;