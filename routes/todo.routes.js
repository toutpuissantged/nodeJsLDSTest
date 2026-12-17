const express = require('express');
const { Gettodos, DeleteDoto, AddTodo } = require('../controllers/todo.controller');
const router = express.Router();

//get all todos 
router.get('/todos', Gettodos);

router.delete('/todo/:id', DeleteDoto)

router.post('/todo', AddTodo)

module.exports = router