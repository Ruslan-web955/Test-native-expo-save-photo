const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const PORT = 3000;

const app = express();
app.use(cors());

const uploadDir = './save-here';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Настройка хранилища
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

app.post('/upload', upload.single('photo'), (req, res) => {
    if (!req.file) {
        return res.status(400).send({ message: 'Файл не получен' });
    }
    console.log('Файл загружен:', req.file.filename);
    res.status(200).send({ message: 'Файл успешно сохранен!', filename: req.file.filename });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Сервер запущен!`);
});