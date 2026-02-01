const express = require("express")
const router = express.Router()
const controller = require("../controller/admin/index")



router.get("/classesTable",controller.classesController.getClassTable)
router.get("/addClasses",controller.classesController.getAddClass)
router.post("/createClass",controller.classesController.createClass)
router.get("/editClass/:id",controller.classesController.getEditClass)
router.post("/updateClass/:id",controller.classesController.updateClass)
router.get("/deleteClass/:id",controller.classesController.deleteClass)
router.get("/assign_subject_class",controller.classesController.getAssignSubject)
router.post("/create_assign_subject_class",controller.classesController.createAssignTeacher)
router.get("/getAssignedSubjectClasses",controller.classesController.getClassesSubject)
router.post("/search",controller.classesController.getSearchAndPagination)

module.exports = router;