const { model } = require("mongoose")

const todos = [
    {
        id: 1,
        title: 'manger',
        isDone: true
    },
    {
        id: 2,
        title: 'boire',
        isDone: false
    },
]

module.exports = todos