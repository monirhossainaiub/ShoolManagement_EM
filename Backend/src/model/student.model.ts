// import { Model, DataTypes } from 'sequelize';
// import sequelize from '../manager/db.manager';
// import { CommonFields } from './audit.model';
// import Gender from './enums/gender.enum';
// import BloodType from './enums/blood-group.enum';

// export class Student extends Model {
//   public id!: number;
//   public studentId!: string;
//   public rollNo!: number;
//   public firstName!: string;
//   public LastName!: string;
//   public gender!: Gender;
//   public bloodGroup!: BloodType;
//   public dob!: Date;
//   public email!: string;
//   public phone!: string;
//   public admissionDate!: Date;
//   public admissionNumber!: string;
//   public presentAddress!: string;
//   public permanentAddress!: string;
//   public previousSchool!: string;
//   public description!: string;
//   public photo!: string;

//   public classId!: number;
//   public hostelRoomId!: number;

//   public fatherName!: string;
//   public fatherPhone!: string;
//   public fatherOccupation!: string;
//   public motherName!: string;
//   public motherPhone!: string;
//   public motherOccupation!: string;
//   public emargencyContact!: string;
//   public emargencyPhone!: string;
//   public emargencyRelation!: string;
//   public gurdianName!: string;
//   public gurdianPhone!: string;
//   public gurdianRelation!: string;
//   public gurdianAddress!: string;

//   public isDisabled!: boolean;
//   public disabledDescription!: string;
//   public disabledBy!: string;
//   public disabledDate!: Date;

// }

// Student.init(
//   {
//     id: {
//       type: DataTypes.INTEGER,
//       primaryKey: true,
//       autoIncrement: true,
//     },
//     name: {
//       type: DataTypes.STRING,
//       allowNull: false,
//     },
//     description: {
//       type: DataTypes.STRING,
//       allowNull: true,
//     },
//     ...CommonFields, 
//   },
//   {
//     sequelize,
//     tableName: 'groups', // Ensure the correct table name
//   }
// );
