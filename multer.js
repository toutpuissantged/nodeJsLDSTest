const express = require('express');
const multer = require('multer');

const app = express();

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

app.listen(3000, () => {
    console.log('Serveur démarré sur le port 3000');
});