import multer from "multer";

// For now, we'll store in memory. In a real app, use a cloud storage service like Cloudinary or S3.
const storage = multer.memoryStorage();

export const upload = multer({
  storage,
});
