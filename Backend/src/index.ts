import express, {Application, Router} from "express";
import "dotenv/config";
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const xss = require('xss-clean');
const hpp = require('hpp');
import Routers from "./routes/route";
// const path = require('path');
import path from 'path';
const cookieParser = require('cookie-parser');
const cors = require('cors');
import fileUpload from 'express-fileupload'; // Add this line

import sequelize from './manager/db.manager';
import globalErrorHandler from "./middleware/globalErrorHandler";

import { Class } from "./model/class.model";
import { Group } from "./model/group.model";
import { ClassGroups } from "./model/class-group.model";
import { Section } from "./model/section.model";
import { ClassSections } from "./model/class-section.model";
import { Shift } from "./model/shift.model";
import { ClassShifts } from "./model/class-shift.model";
import { Income } from "./model/income.model";
import { IncomeHead } from "./model/incomeHead.model";
import { defineAssociations } from "./model/associations";

const app: Application = express();

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));
// Serving static files
app.use(express.static(path.join(__dirname, 'public')));
console.log('Views Directory:', path.join(__dirname, 'views'));

// 1) GLOBAL MIDDLEWARES
// Set security HTTP headers
app.use(helmet());

// Limit requests from same API
const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message: 'Too many requests from this IP, please try again in an hour!'
  });
  app.use('/api', limiter);

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '10kb' })); 

// Data sanitization against XSS // like html tag and javascript <><>
app.use(xss());
const corsOptions = {
    origin: "http://localhost:4200",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE"
};

app.use(cors(corsOptions));

const optionsJson ={
    limit: '100mb'
};

const optionsUrlencoded ={
    limit: '100mb',
    extends: true
};

app.use(express.json(optionsJson));
app.use(express.urlencoded(optionsUrlencoded));
app.use(fileUpload()); // Add this line to handle file uploads

app.use(cookieParser());
// Prevent parameter pollution 
app.use(hpp())
// app.use(
//     hpp({
//       whitelist: [
//         'duration',
//         'ratingsQuantity',
//         'ratingsAverage',
//         'maxGroupSize',
//         'difficulty',
//         'price'
//       ]
//     })
//   );

app.use(globalErrorHandler);

const expressServer = app.listen(
   // process.env.PORT,
    8080,
    //process.env.HOST,
    "localhost",
    (): void => {
        console.log(`Server running here http://${process.env.HOST}:${process.env.PORT}`);
    }
);

Routers({ app }); 

// Group.belongsToMany(Class, { through: ClassGroups, foreignKey: 'groupId', as: 'Classes' });
// Class.belongsToMany(Group, { through: ClassGroups, foreignKey: 'classId', as: 'Groups' });

// //class section
// Section.belongsToMany(Class, { through: ClassSections, foreignKey: 'sectionId', as: 'Classes' });
// Class.belongsToMany(Section, { through: ClassSections, foreignKey: 'classId', as: 'Sections' });

// //class shift
// Shift.belongsToMany(Class, { through: ClassShifts, foreignKey: 'shiftId', as: 'Classes' });
// Class.belongsToMany(Shift, { through: ClassShifts, foreignKey: 'classId', as: 'Shifts' });

// Income.belongsTo(IncomeHead, { foreignKey: 'headId' });


// Define associations
defineAssociations();


sequelize
//Replace sync({ alter: true }) with migrations for production.
  .sync({ force: false, alter: false }) 
  .then(() => {
    console.log("All models were synchronized successfully.");
  })
  .catch((error: any) => {
    console.error("Error synchronizing models:", error);
  });



//docker run --name postgres_app -e POSTGRES_PASSWORD=docker -e POSTGRES_USER=root -e POSTGRES_DB=app_db -p 5432:5432 -d postgres
