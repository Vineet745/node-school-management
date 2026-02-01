const express = require("express")
const router = express.Router()
const controller = require("../controller/admin/index")



router.get("/subjectTable",controller.subjectController.getSubjectTable)
router.get("/addSubject",controller.subjectController.getAddSubject)
router.post("/createSubject",controller.subjectController.createSubject)
router.get("/editSubject/:id",controller.subjectController.getEditSubject)
router.post("/updateSubject/:id",controller.subjectController.updateSubject)
router.get("/deleteSubject/:id",controller.subjectController.deleteSubject)
router.get("/assign_teacher_subject",controller.subjectController.getAssignTeacher)
router.post('/create_assign_teacher_subject',controller.subjectController.createAssignTeacher)
router.get("/getAssignedTeacherSubject",controller.subjectController.getTeacherSubject)

module.exports = router;