const mongoose = require('mongoose')

const dbConnection = async () => {
    try {
        const response = await mongoose.connect(process.env.MONGODB);
    } catch (error) {
        console.error("Error", error);
        process.exit();
    }
}

module.exports = dbConnection