////postgresql
// const Sequelize = require('sequelize');

// const sequelize = new Sequelize(process.env.DB_SCHEMA || 'teamapp', process.env.DB_USER || 'root', process.env.DB_PASSWORD || 'docker', {
//     dialect: process.env.DB_DIALECT || 'postgres',
//     host: process.env.DB_HOST || 'localhost',
//     port: process.env.DB_PORT || '5432',
//     logging: false
// });

// export default sequelize;

//mysql
import { Sequelize, Dialect } from 'sequelize';

// Load environment variables

const DB_SCHEMA = process.env.DB_SCHEMA || 'mydb';
const DB_USER = process.env.DB_USER || 'user';
const DB_PASSWORD = process.env.DB_PASSWORD || 'password';
const DB_HOST = process.env.DB_HOST || 'localhost';  // Change this to `mysql` if using Docker
const DB_PORT = process.env.DB_PORT || 3306;
const DB_DIALECT = process.env.DB_DIALECT || 'mysql';  // Make sure to use 'mysql'

const sequelize = new Sequelize(DB_SCHEMA, 
                                DB_USER, 
                                DB_PASSWORD, 
                                {
                                  dialect: DB_DIALECT as Dialect,  // Explicitly cast to `Dialect` type
                                  host: DB_HOST,
                                  port: Number(DB_PORT),  // Ensure the port is a number, not a string
                                  logging: false,  // Optional: Disable logging
                                });

export default sequelize;

