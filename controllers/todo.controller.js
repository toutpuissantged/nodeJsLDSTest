const TodoModel = require("../models/todo.models");


const Gettodos = async (req, res) => {

    const todos = await TodoModel.find()
    res.json({
        todos: todos,
        status: 200,
        test: 'ok'
    });
}

const DeleteDoto = async (req, res) => {
    const id = 1
    res.json(await TodoModel.findByIdAndDelete(id));
}

const AddTodo = async (req, res) => {
    const { title } = req.body

    //created todo in DB
    const todo = await TodoModel.create({
        id: 1,
        title,
    })

    // TodoModel.findByIdAndUpdate(id, {})

    res.json({
        todo,
        status: 201
    })

}


module.exports = {
    Gettodos, DeleteDoto, AddTodo
}