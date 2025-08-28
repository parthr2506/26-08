const mongoose = require("mongoose")

const connectDB = (url) => {
    return mongoose.connect(url)
}
// mongoose.connect(connectionString)
//     .then(() => console.log("Conected TO DB"))
//     .catch((error) => console.log(error))
module.exports = connectDB;