import { Group, GroupDto } from "../../groups/models/group";

export interface ClassGroupDto{
    classId: number;
    className: string;
    groups: Group[];
}

export interface ClassGroupMapper{
    classId: number;
    groupIds: number[];
}