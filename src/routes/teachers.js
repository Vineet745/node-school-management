const express = require("express")
const router = express.Router()
const controller = require("../controller/admin/index")



router.get("/teacherTable",controller.teachersController.getTeacherTable)
router.get("/addTeacher",controller.teachersController.getAddTeacher)
router.post("/createTeacher",controller.teachersController.addTeacher)
router.get("/editTeacher/:id",controller.teachersController.editTeacher)
router.post("/updateTeacher/:id",controller.teachersController.updateTeacher)
router.get("/deleteTeacher/:id",controller.teachersController.deleteTeacher)
router.get("/assign_teacher_classes",controller.teachersController.getAssignClass)
router.post('/create_assign_teacher_class',controller.teachersController.createAssignTeacher)
router.get("/getTeacherClasses",controller.teachersController.getTeacherClasses)
module.exports = router;