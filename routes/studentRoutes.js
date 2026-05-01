
const express = require('express');
const router = express.Router();

const studentController = require('../controller/studentController');

router.post('/students',studentController.addStudent);
 router.get('/students',studentController.getStudent);
 
 router.get('/students/:id',studentController.getStudentByID);
 router.put('/students/:id',studentController.updateStudentByID);
 router.delete('/students/:id',studentController.deleteStudentByID);

module.exports=router;