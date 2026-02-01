const express = require("express")
const router = express.Router()
const controller = require("../controller/admin/index")


router.get("/getloginPage",controller.authController.getAdminLoginPage)
router.post("/login",controller.authController.login)
router.get("/dashboard",controller.authController.getDashboardPage)



module.exports = router