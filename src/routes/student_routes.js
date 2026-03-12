const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student_controller");
router.get("/students", studentController.getStudents);
router.post("/students", studentController.createStudent);
router.delete("/students/:id", studentController.deleteStudent);
module.exports = router;
