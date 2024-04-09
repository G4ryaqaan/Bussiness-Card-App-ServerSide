const express = require('express');
const cors = require('cors');
require('dotenv').config();

//app
const app = express();
app.use(cors());

// DB Connection:
const dbconnection = require('./db');
dbconnection()

// middlewares
app.use(express.static('public'));
app.use(express.json());
app.use(cors());


// ROUETES 
const userRoutes = require('./routes/user');
const authRoutes = require('./routes/auth');
const watsonRoutes = require('./routes/watson2');
const voice = require('./routes/voice')
//const assistantRoutes = require('./routes/assistant')


app.use('/api/user', userRoutes);
app.use('/api/auth', authRoutes); 
app.use('/api/text', watsonRoutes);
app.use('/api/speech', voice);
//app.use('/api/assistant', assistantRoutes);


 
//Port 
const port = process.env.PORT || 8080; 
app.listen(port, () => console.log("Port listening on "+ port)); 