const express = require('express');
const fs = require('fs');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const ffmpeg = require('fluent-ffmpeg');

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function(req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });

router.post('/', upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).send('No file uploaded.');
  }

  console.log('Received file:', req.file.path);

  const inputPath = req.file.path;
  const outputPath = inputPath.replace(path.extname(req.file.originalname), '-converted.wav');

  ffmpeg(inputPath)
    .toFormat('wav')
    .on('error', (err) => {
      console.error('An error occurred:', err);
      res.status(500).send({ message: 'Error processing your request', error: err.message });
    })
    .on('end', () => {
      console.log('Conversion finished.');
  
      fs.unlinkSync(inputPath);
      res.send({ message: 'File uploaded and converted successfully.', filePath: outputPath });
    })
    .save(outputPath);
});

module.exports = router;
