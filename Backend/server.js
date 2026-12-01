require("dotenv").config()
const app = require("./src/app")
const connectToDB = require("./src/config/database")
// Connection of server to detabase established.
connectToDB()

app.listen(3000, () => {
    console.log("Server is running on port: 3000")
})