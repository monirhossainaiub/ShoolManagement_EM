// src/model/common.fields.ts
import { DataTypes } from 'sequelize';

export const CommonFields = {
//   id: {
//     type: DataTypes.BIGINT,
//     autoIncrement: true,
//     allowNull: false,
//     primaryKey: true,
//   },
  createdBy: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  updatedBy: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  deletedBy: {
    type: DataTypes.BIGINT,
    allowNull: true,
  },
  deletedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },
};

export const CommonOptions = {
  timestamps: true, // Adds createdAt and updatedAt
  paranoid: true,   // Enables soft delete with deletedAt
  defaultScope: {
    where: { deletedAt: null }, // Exclude soft-deleted rows by default
  },
  scopes: {
    withDeleted: { where: {} }, // Include soft-deleted rows explicitly
  },
};
