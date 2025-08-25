
// doctorRoute.js
import express from 'express';
import {doctorList , loginDoctor,appointmentsDoctor,appointmentComplete,appointmentCancel,doctorDashboard,doctorProfile, updateDoctorProfile}  from '../controllers/doctorControllers.js'
import authDoctor from '../middlewares/authDoctor.jsx';
const doctorRouter = express.Router();

doctorRouter.get('/list',doctorList)
doctorRouter.post('/login',loginDoctor)
doctorRouter.get('/appointments',authDoctor,appointmentsDoctor)
doctorRouter.post('/complete-appointment',authDoctor,appointmentComplete)
doctorRouter.post('cancel-appointment',authDoctor,appointmentCancel)
doctorRouter.get('/dashboard',authDoctor, doctorDashboard)
doctorRouter.get('/profile',authDoctor,doctorProfile)
doctorRouter.get('/update-profile',authDoctor,updateDoctorProfile)

export default  doctorRouter