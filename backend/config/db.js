const mongoose = require('mongoose')

const MONGO_URI = process.env.MONGO_URI ;


const connectDB =  async() => {
    try{ 
            await mongoose.connect(MONGO_URI);
            console.log("Data Base Connected Successfullyy !!!....");
    }
    catch(err){
            console.error('database connection failed... : ',err.message)
            process.exit(1);
    }
};

module.exports = connectDB;
