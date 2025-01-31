enum BloodType {
    OPositive = "O+",
    APositive = "A+",
    BPositive = "B+",
    ABPositive = "AB+",
    ABNegative = "AB-",
    ANegative = "A-",
    BNegative = "B-",
    ONegative = "O-"
}

// Optional: Create a mapping object for display names
const BloodDisplayNames: Record<BloodType, string> = {
    [BloodType.OPositive]: "O+",
    [BloodType.APositive]: "A+",
    [BloodType.BPositive]: "B+",
    [BloodType.ABPositive]: "AB+",
    [BloodType.ABNegative]: "AB-",
    [BloodType.ANegative]: "A-",
    [BloodType.BNegative]: "B-",
    [BloodType.ONegative]: "O-"
};

export default BloodType;
export { BloodDisplayNames };