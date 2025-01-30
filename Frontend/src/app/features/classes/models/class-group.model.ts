import { Group, GroupDto } from "../../groups/models/group";

export interface ClassGroupDto{
    id: number;
    name: string;
    groups: Group[];
}

export interface ClassGroupMapper{
    classId: number;
    groupIds: number[];
}