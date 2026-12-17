const express = require('express')
const multer = require('multer');
const mongoose = require('mongoose');


const todoRoutes = require('./routes/todo.routes');


const app = express();
app.use(express.json());


const upload = multer({
    dest: 'uploads/'
});

app.post('/upload', upload.single('image'), (req, res) => {

    console.log(req.file);

    res.json({
        message: 'Image envoyée avec succès',
        file: req.file
    });

});

const PORT = 3000
app.use('/', todoRoutes);



mongoose.connect('mongodb://localhost:27017/todo_db')
    .then(() => {
        console.log('MongoDB connecté');
    })
    .catch((error) => {
        console.log('error', error);
    });

app.listen(PORT, () => {
    console.log(`Server initiated on http://localhost:${PORT}`);
});