import { Shift } from "../../shifts/models/shift.model";

export interface ClassShiftDto{
    id: number;
    name: string;
    shifts: Shift[];
}

export interface ClassShiftMapper{
    classId: number;
    shiftIds: number[];
}