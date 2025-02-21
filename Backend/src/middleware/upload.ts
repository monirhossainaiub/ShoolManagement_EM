import multer from "multer";

const storage = multer.memoryStorage(); // Store file in memory as a buffer

const fileFilter = (req: any, file: Express.Multer.File, cb: any) => {
    const allowedFileTypes = ["image/jpeg", "image/png", "image/webp"];
    if (allowedFileTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type. Only JPG, PNG, and WEBP are allowed."));
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
});

export default upload;
