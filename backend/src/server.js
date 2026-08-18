import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const PORT = process.env.PORT || 5000;
const UPLOAD_DIR = process.env.UPLOAD_DIR || 'uploads';
const DATA_FILE = process.env.DATA_FILE || 'data/cards.json';
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';

const uploadDirPath = path.join(rootDir, UPLOAD_DIR);
const dataFilePath = path.join(rootDir, DATA_FILE);
const dataDirPath = path.dirname(dataFilePath);

if (!fs.existsSync(uploadDirPath)) {
  fs.mkdirSync(uploadDirPath, { recursive: true });
}

if (!fs.existsSync(dataDirPath)) {
  fs.mkdirSync(dataDirPath, { recursive: true });
}

if (!fs.existsSync(dataFilePath)) {
  fs.writeFileSync(dataFilePath, JSON.stringify([], null, 2), 'utf-8');
}

const app = express();

app.use(
  cors({
    origin: ALLOWED_ORIGIN,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(uploadDirPath));

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDirPath);
  },
  filename: (_req, file, cb) => {
    const time = Date.now();
    const safeName = file.originalname.replace(/\s+/g, '-').toLowerCase();
    cb(null, `${time}-${safeName}`);
  },
});

const upload = multer({ storage });

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'student-id-card-backend' });
});

app.post('/api/upload', upload.single('photo'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded. Use form-data key: photo' });
  }

  const imageUrl = `/uploads/${req.file.filename}`;
  return res.status(201).json({ imageUrl, filename: req.file.filename });
});

app.post('/api/cards', (req, res) => {
  const payload = req.body;

  if (!payload || !payload.idNo || !payload.fullName) {
    return res.status(400).json({ message: 'Missing required fields: idNo, fullName' });
  }

  let records = [];
  try {
    records = JSON.parse(fs.readFileSync(dataFilePath, 'utf-8'));
  } catch {
    records = [];
  }

  const record = {
    ...payload,
    savedAt: new Date().toISOString(),
  };

  records.push(record);
  fs.writeFileSync(dataFilePath, JSON.stringify(records, null, 2), 'utf-8');

  return res.status(201).json({ message: 'Card data saved', record });
});

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Backend running on http://localhost:${PORT}`);
});
