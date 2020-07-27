import multer from 'multer';
import { Request, Response, NextFunction } from 'express';

const storage = multer.diskStorage({
  destination: require('path').join(__dirname, '..', '..', 'public', 'course-thumbnails'),
  filename: (req, file, cb: any) => {
    cb(null, new Date() + require('path').extname(file.originalname).toLowerCase());
  },
});

const CourseThumbnail = multer({
  storage,
  dest: require('path').join(__dirname, '..', '..', 'public' + 'course-thumbnails'),
  limits: { fileSize: 5000000 },
  fileFilter: (req, file, cb: any) => {
    const fileTypes = /jpeg|jpg|png|gif/;
    const mimetype = fileTypes.test(file.mimetype);
    const extname = fileTypes.test(require('path').extname(file.originalname));

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      return cb('Error: just images allowed');
    }
  },
}).single('file');

export default { CourseThumbnail };
