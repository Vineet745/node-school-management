const express = require("express")
const app = express()
const flash = require("connect-flash")
const cookieParser = require("cookie-parser")
const bodyParser = require("body-parser")
const cors = require("cors")


app.use(express.json())
app.use(express.urlencoded({extended :true}))
app.set('view engine', 'ejs')
app.use(express.static('views'));
app.use(cors())
app.use(cookieParser())
// app.use(session)
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public/"));
require('dotenv').config();


// Routes

const adminRoute = require("./routes/admin")
const schoolRoute = require("./routes/schools")
const classRoute = require("./routes/classes")
const studentRoute = require("./routes/students")
const subjectRoute = require("./routes/subjects")
const teacherRoute = require("./routes/teachers")


app.use("/admin",adminRoute) 
app.use("/school",schoolRoute)
app.use("/classes",classRoute)
app.use("/students",studentRoute)
app.use("/subjects",subjectRoute)
app.use("/teachers",teacherRoute)




module.exports = app 