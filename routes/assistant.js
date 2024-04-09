const prompt = require('prompt-sync')();
const AssistantV2 = require('ibm-watson/assistant/v2');
const { IamAuthenticator } = require('ibm-watson/auth');
const express = require('express');
const router = express.Router();


const assistant = new AssistantV2({
  version: '2021-11-27',
  authenticator: new IamAuthenticator({
    apikey: 'Gzr9iv9ZFaCPEFSq6tkUmgSccYZjKkcZdHEAlvyeJu2c', 
  }),
  url: 'https://api.eu-gb.assistant.watson.cloud.ibm.com/instances/41a6e514-2524-4a23-9a42-5816945d4d5f', 
});

const assistantId = '47d68bfb-7482-4093-9d5e-ac850a9aa6f8'; 

messageInput = {
  messageType: 'text',
  text: '',
};
context = {};
let { text } = req.body;
sendMessage(messageInput);

function sendMessage(messageInput, context) {
  assistant
    .messageStateless({
      assistantId,
      input: messageInput,
      context: context,
    })
    .then(res => {
      processResult(res.result);
    })
    .catch(err => {
      console.log(err); 
    });
}

function processResult(result) {

  let context = result.context

  if (result.output.generic) {
    if (result.output.generic.length > 0) {
      result.output.generic.forEach( response => {
        if (response.response_type === 'text') {
          console.log(response.text);
        }  
      });
    }

    sendMessage(newMessageInput, context);
  }
}


router.post('/', async (req, res) => {
  text  = req.body;
  sendMessage(text);
});

module.exports = router;