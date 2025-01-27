import { DataTypes } from "sequelize";
import sequelize from "../manager/db.manager";

export interface ICountry {
    id: number;
    name: string;
}

const Country = sequelize.define('Country', {
    id: {
        type: DataTypes.BIGINT,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true, // Ensuring uniqueness
        validate: {
            notEmpty: {
                msg: 'Name cannot be empty.', // Error message for empty values
            },
            len: {
                args: [1, 30],
                msg: 'Name must be between 1 and 30 characters.',
            },
        },
    },
}, {
    // //tableName: 'countries', // Explicit table name
    // timestamps: true, // Add createdAt and updatedAt fields
    // //freezeTableName: true, // Prevent Sequelize from pluralizing the table name
});

export default Country;
