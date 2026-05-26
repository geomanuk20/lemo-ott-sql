const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ensure the uploads directory exists
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure local disk storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Generate a unique filename using timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

// Create the multer instance
const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Basic file filter to allow common images and videos
    const isVideo = file.mimetype.startsWith('video/') || file.originalname.match(/\.(mp4|mkv|webm|avi|mov)$/i);
    const isImage = file.mimetype.startsWith('image/') || file.originalname.match(/\.(jpg|jpeg|png|webp|gif)$/i);
    
    if (isVideo || isImage) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images and videos are allowed.'));
    }
  }
});

module.exports = { upload };
