const express = require("express")
const router = express.Router()
const controller = require("../controller/admin/index")



router.get("/schoolTable",controller.schoolController.getSchoolTable)
router.get("/addSchool",controller.schoolController.getAddSchool)
router.post("/addSchool",controller.schoolController.addSchool)
router.get("/editSchool/:id",controller.schoolController.editSchool)
router.post("/updateSchool/:id",controller.schoolController.updateSchool)
router.get("/deleteSchool/:id",controller.schoolController.deleteSchool)
router.get("/assign_school_classes",controller.schoolController.assignSchool)
router.post("/create_assign_school_classes",controller.schoolController. createSchoolClass)
router.get("/getSchoolClasses",controller.schoolController.getSchoolAndClass)
router.post("/search",controller.schoolController.getSearchAndPagination)



module.exports = router;