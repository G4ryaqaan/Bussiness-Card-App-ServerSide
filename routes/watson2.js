const express = require('express');
const TextToSpeechV1 = require('ibm-watson/text-to-speech/v1');
const { IamAuthenticator } = require('ibm-watson/auth');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const textToSpeech = new TextToSpeechV1({
  authenticator: new IamAuthenticator({
    apikey: 'g3zlLexC91xHk3861d8i5JNfVyA_t0uAcjUmOWlppaI2',
  }),
  serviceUrl: 'https://api.eu-gb.text-to-speech.watson.cloud.ibm.com/instances/ee2cd8fe-d8ac-4246-a81e-8a2ecfbf6127'
});

const validateText = (text) => {
  if (!text || typeof text !== 'string' || text.trim() === '') {
    return false;
  }
  return true;
};

router.post('/', async (req, res) => {
  const { text } = req.body;

  if (!validateText(text)) {
    return res.status(400).send({ message: 'Invalid text input provided.' });
  }

  const synthesizeParams = {
    text: text,
    accept: 'audio/wav',
    voice: 'en-US_AllisonV3Voice', 
  };

  textToSpeech.synthesize(synthesizeParams)
    .then(response => {
      return textToSpeech.repairWavHeaderStream(response.result);
    })
    .then(buffer => {
      const filename = 'audio.wav'; 
      const filePath = path.join(__dirname, '..', 'public', filename);
      fs.writeFileSync(filePath, buffer);

      res.send({ message: 'Text-to-speech conversion successful', filename: filename });
    })
    .catch(err => {
      console.error('Error:', err);
      res.status(500).send({ message: 'Error processing your request' });
    });
});


router.get('/', (req, res) => {
  const audioPath = path.join(__dirname, '..','public', 'audio.wav');
  console.log(audioPath)

  res.sendFile(audioPath);
});

module.exports = router;