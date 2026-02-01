const express = require("express");
const router = express.Router();
const controller = require("../controller/admin/index");

router.get("/studentTable", controller.studentController.getStudentTable);
router.get("/addStudent", controller.studentController.getAddStudent);
router.post("/createStudent", controller.studentController.createStudent);
router.get("/editStudent/:id",controller.studentController.editStudent)
router.post("/updateStudent/:id",controller.studentController.updateStudent)
router.get("/deleteStudent/:id",controller.studentController.deleteStudent)
router.post("/search",controller.studentController.getSearchAndPagination)

module.exports = router;
