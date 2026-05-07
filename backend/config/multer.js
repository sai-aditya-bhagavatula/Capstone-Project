import multer from "multer";

export const upload = multer({
  //store in RAM
  storage: multer.memoryStorage(),
  //to avoid RAM overflow
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB
  },
  //for security validation
  fileFilter: (req, file, cb) => {
    const allowed = ["image/jpeg","image/png","image/jpg"];
    if (allowed.includes(file.mimetype)) { cb(null, true); }
    else { cb(Object.assign(new Error("Only JPG/PNG allowed"),{status:400})); }
  },
});