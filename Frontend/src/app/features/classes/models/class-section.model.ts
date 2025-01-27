import { Section } from "../../sections/models/section.model";

export interface ClassSectionDto{
    id: number;
    name: string;
    sections: Section[];
}

export interface ClassSectionMapper{
    classId: number;
    sectionIds: number[];
}