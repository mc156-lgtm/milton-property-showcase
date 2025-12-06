import { Request, Response, Router } from 'express';
import multer from 'multer';
import { storagePut } from './storage';

const router = Router();

// Configure multer for memory storage
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

// Upload property image endpoint
router.post('/upload-property-image', upload.single('file'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const propertyId = req.body.propertyId;
    if (!propertyId) {
      return res.status(400).json({ error: 'Property ID is required' });
    }

    // Generate unique filename
    const timestamp = Date.now();
    const randomStr = Math.random().toString(36).substring(7);
    const extension = req.file.originalname.split('.').pop();
    const filename = `property-${propertyId}-${timestamp}-${randomStr}.${extension}`;

    // Upload to S3
    const fileKey = `properties/${propertyId}/${filename}`;
    const result = await storagePut(fileKey, req.file.buffer, req.file.mimetype);

    res.json({
      success: true,
      url: result.url,
      key: result.key,
    });
  } catch (error) {
    console.error('Image upload error:', error);
    res.status(500).json({ error: 'Failed to upload image' });
  }
});

export default router;
