const mongoose = require('mongoose')

const dbConnection = async () => {
    try {
        console.log("ENBB", process.env.MONGODB)
        const response = await mongoose.connect(process.env.MONGODB);
        // const response = await mongoose.connect(process.env.MONGODB)
        console.log("Mongoose Connected")
    } catch (error) {
        console.error("Error", error);
        process.exit();
    }
}

module.exports = dbConnection