import { RoutesInput } from "../type/type";
import { Request, Response } from "express";
import authRouter from './auth.route';
import viewRouter from './view.route';
import testRouter from './test.route';
import countryRouter from './country.route';
import groupRouter from './group.route';
import sectionRouter from './section.route';
import paymentMethodRouter from './paymentMethod.route';
import designationRouter from './designation.route';
import departmentRouter from './department.route';
import leaveTypeRouter from './leave-type.route';
import contractTypRouter from './contract-type.route';
import roleRouter from './role.route';
import feeHeadRouter from './fee-head.route';    

import hostelTypeRouter from './hostel-type.route';
import hostelRouter from './hostel.route';
import roomTypeRouter from './room-type.route';
import hostelRoomRouter from './hostel-room.route';

import incomeHeadRouter from './incomeHead.route';
import incomeRouter from './income.route';
import expenseHeadRouter from './expenseHead.route';
import expenseRouter from './expense.route';
import shiftRouter from './shift.route';
import classRouter from './class.route';
import errorMiddleware from "../middleware/errorMiddleware";
import { asyncHandler } from "../middleware/asyncHandler";
import ClassController from "../controller/class.controller";

import guardianRouter from './guardian.route'; 
import fileRoutes from './file.routes';

const BASE_URL = process.env.BASE_URL || '/api';

const routes = ({ app }: RoutesInput) => {
    app.get('/set-cookie', (req: Request, res: Response) => {
        console.log('cookie is working')
        res.cookie('myCookie', 'Hello World!', { maxAge: 900000, httpOnly: true });
        res.send('Cookie has been set');
    });

    app.get("/", (request: Request, response: Response) => {
        response.send("Hello typescript with node.js");
    });

    // Registering routers with asyncHandler wrapped for async operations
    app.use(BASE_URL + '/user', viewRouter);
    app.use(BASE_URL + '/users', authRouter);
    app.use(BASE_URL + '/tests', testRouter);
    app.use(BASE_URL + '/countries', asyncHandler(countryRouter)); 
    app.use(BASE_URL + '/groups', asyncHandler(groupRouter));
    app.use(BASE_URL + '/sections', asyncHandler(sectionRouter));

    app.use(BASE_URL + '/payment-methods', asyncHandler(paymentMethodRouter));
    app.use(BASE_URL + '/designations', asyncHandler(designationRouter));
    app.use(BASE_URL + '/departments', asyncHandler(departmentRouter));
    app.use(BASE_URL + '/leave-types', asyncHandler(leaveTypeRouter));
    app.use(BASE_URL + '/contract-types', asyncHandler(contractTypRouter));
    app.use(BASE_URL + '/roles', asyncHandler(roleRouter));
    app.use(BASE_URL + '/fee-heads', asyncHandler(feeHeadRouter));

    //hostel 
    app.use(BASE_URL + '/hostel-types', asyncHandler(hostelTypeRouter));
    app.use(BASE_URL + '/hostels', asyncHandler(hostelRouter));
    app.use(BASE_URL + '/room-types', asyncHandler(roomTypeRouter));
    app.use(BASE_URL + '/hostel-rooms', asyncHandler(hostelRoomRouter));

    app.use(BASE_URL + '/income-heads', asyncHandler(incomeHeadRouter));
    app.use(BASE_URL + '/incomes', asyncHandler(incomeRouter));

    app.use(BASE_URL + '/expense-heads', asyncHandler(expenseHeadRouter));
    app.use(BASE_URL + '/expenses', asyncHandler(expenseRouter));

    app.use(BASE_URL + '/shifts', asyncHandler(shiftRouter));
    app.use(BASE_URL + '/classes', asyncHandler(classRouter));

    app.use(BASE_URL + '/classes-groups', asyncHandler(ClassController.getAssignedClassGroups));
    app.use(BASE_URL + '/classes-sections', asyncHandler(ClassController.getAssignedClassSections));
    app.use(BASE_URL + '/classes-shifts', asyncHandler(ClassController.getAssignedClassShifts));
    app.use(BASE_URL + '/classes-shifts', asyncHandler(ClassController.getAssignedClassShifts));
    
    app.use(BASE_URL + '/guardians', asyncHandler(guardianRouter));
    app.use(BASE_URL + '/files', asyncHandler(fileRoutes));
    

    // Get invalid request
    app.get("*", function(req, res, next) {
        let msg = `Page not found. Tried to reach ${req.originalUrl}`;
        next(new Error(msg)); // Throwing an error to be caught by error middleware
    });

    // Ensure you have the error middleware at the end of your middleware stack in your main application
    app.use(errorMiddleware); // This must come after your routes
}

export default routes;

