const mongoose = require('mongoose')

module.exports = () => {
    const connectionParams = {
        useNewUrlParser: true,
        useUnifiedTopology: true
    };
    try {
        mongoose.connect(process.env.MONGODB_URL, connectionParams);
        console.log("Database Connected") 
    } catch (error) {  
        console.error(error)
    } 
}