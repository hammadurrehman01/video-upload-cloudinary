import multer from 'multer';
import path from 'path';

// Store file in memory to upload directly to Cloudinary
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ext === '.mp4') {
    cb(null, true);
  } else {
    cb(new Error('Only .mp4 files are allowed'), false);
  }
};

const upload = multer({ storage, fileFilter });

export default upload;
