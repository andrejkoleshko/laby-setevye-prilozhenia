import { Router, Request, Response } from 'express';
import multer, { Multer } from 'multer';
import path from 'path';
import {
  listFiles,
  readFileContent,
  writeFile,
  deleteFile,
  getFileStats,
  moveFile,
  ensureUploadsDir
} from '../fileService';

const router: Router = Router();
const uploadsDir: string = path.join(process.cwd(), 'uploads');

// Настройка Multer
const storage = multer.diskStorage({
  destination: async (req, file, cb): Promise<void> => {
    try {
      await ensureUploadsDir();
      cb(null, uploadsDir);
    } catch (err) {
      cb(err as Error, uploadsDir);
    }
  },
  filename: (req, file, cb): void => {
    const uniqueSuffix: string = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload: Multer = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB
});

interface FileRequest extends Request {
  params: {
    filename: string;
  };
}

// GET /api/files — список файлов
router.get('/files', async (req: Request, res: Response): Promise<void> => {
  try {
    await ensureUploadsDir();
    const files = await listFiles();
    res.json({
      success: true,
      count: files.length,
      files: files
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : 'Unknown error'
    });
  }
});

// GET /api/files/:filename — содержимое файла
router.get('/files/:filename', async (req: FileRequest, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    const content = await readFileContent(filename);
    res.json({
      success: true,
      filename: filename,
      content: content
    });
  } catch (err) {
    res.status(404).json({
      success: false,
      error: err instanceof Error ? err.message : 'File not found'
    });
  }
});

// POST /api/files — создание/запись файла
router.post('/files', async (req: Request, res: Response): Promise<void> => {
  try {
    const { filename, content } = req.body as { filename?: string; content?: string };

    if (!filename || typeof filename !== 'string') {
      res.status(400).json({
        success: false,
        error: 'Invalid filename'
      });
      return;
    }

    if (content === undefined) {
      res.status(400).json({
        success: false,
        error: 'Content is required'
      });
      return;
    }

    await writeFile(filename, content);
    res.status(201).json({
      success: true,
      message: 'File created successfully',
      filename: filename,
      size: content.length
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err instanceof Error ? err.message : 'Failed to create file'
    });
  }
});

// POST /api/files/upload — загрузка файла (multipart/form-data)
router.post(
  '/files/upload',
  upload.single('file'),
  async (req: Request, res: Response): Promise<void> => {
    try {
      if (!req.file) {
        res.status(400).json({
          success: false,
          error: 'No file provided'
        });
        return;
      }

      res.status(201).json({
        success: true,
        message: 'File uploaded successfully',
        filename: req.file.filename,
        originalName: req.file.originalname,
        size: req.file.size,
        path: req.file.path
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Upload failed'
      });
    }
  }
);

// DELETE /api/files/:filename — удаление файла
router.delete('/files/:filename', async (req: FileRequest, res: Response): Promise<void> => {
  try {
    const { filename } = req.params;
    await deleteFile(filename);
    res.json({
      success: true,
      message: 'File deleted successfully',
      filename: filename
    });
  } catch (err) {
    res.status(404).json({
      success: false,
      error: err instanceof Error ? err.message : 'File not found'
    });
  }
});

// GET /api/files/:filename/stats — статистика файла
router.get(
  '/files/:filename/stats',
  async (req: FileRequest, res: Response): Promise<void> => {
    try {
      const { filename } = req.params;
      const stats = await getFileStats(filename);
      res.json({
        success: true,
        stats: stats
      });
    } catch (err) {
      res.status(404).json({
        success: false,
        error: err instanceof Error ? err.message : 'File not found'
      });
    }
  }
);

// POST /api/files/:filename/rename — переименование файла
router.post(
  '/files/:filename/rename',
  async (req: FileRequest, res: Response): Promise<void> => {
    try {
      const { filename } = req.params;
      const { newName } = req.body as { newName?: string };

      if (!newName || typeof newName !== 'string') {
        res.status(400).json({
          success: false,
          error: 'Invalid new filename'
        });
        return;
      }

      await moveFile(filename, newName);
      res.json({
        success: true,
        message: 'File renamed successfully',
        oldName: filename,
        newName: newName
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        error: err instanceof Error ? err.message : 'Failed to rename file'
      });
    }
  }
);

export default router;
