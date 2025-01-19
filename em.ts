export class Session{
    id: number;
    name: string; // '2024-2025, 2023-2024
}

class Class{
    id: number;
    name: string; // One, Two, Three, Four, Five, Six
    MarkLavel_Theory: string;
    MarkLavel_Objective: string;
    MarkLavel_practical: string;
    MarkLavel_CA_CBA: string;
    MarkLavel_Viva: string;
    active: boolean;
}

interface Shift{
    id: number;
    name: string; // Morning, Day, Evening, Night
    active: boolean;
}

interface Subject{
    id: number;
    subject_category: string;//General, Optional, Continuous Assesment
    name: string; // Bangla, English, Math, Biology
    code: string;
    active: boolean;
    passMarkingSystem: number[]; // enum or db // dropdown
    //file/ Syllabus
    passingMark: number; //  33
    Marks// theory: 50, Objective: 20, Practical: 20, Viva: 10
}