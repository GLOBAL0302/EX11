import multer from 'multer';
import path from 'path';

import { promises as fs } from 'fs';
import { randomUUID } from 'crypto';
import config from '../config';
const imageStorage = multer.diskStorage({
  destination: async (req, file, cb) => {
    const destDir = path.join(config.publicPath, 'images');
    await fs.mkdir(destDir, { recursive: true });
    cb(null, destDir);
  },
  filename: async (_req, file, cb) => {
    const ex = path.extname(file.originalname);
    cb(null, '/' + randomUUID() + ex);
  },
});

export const imagesUpload = multer({ storage: imageStorage });
