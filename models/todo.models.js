const { default: mongoose } = require("mongoose");


const todoSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    isDone: {
        type: Boolean,
        default: false
    },
})

const TodoModel = mongoose.model('Todo', todoSchema)

module.exports = TodoModel