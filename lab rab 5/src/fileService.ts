import { promises as fs } from 'fs';
import path from 'path';

export interface FileInfo {
  name: string;
  path: string;
  size: number;
  isDirectory: boolean;
  created: Date;
  modified: Date;
}

const UPLOADS_DIR: string = path.join(process.cwd(), 'uploads');

export async function ensureUploadsDir(): Promise<void> {
  try {
    await fs.mkdir(UPLOADS_DIR, { recursive: true });
  } catch (err) {
    console.error('Failed to create uploads directory:', err);
  }
}

export async function listFiles(directory: string = UPLOADS_DIR): Promise<FileInfo[]> {
  try {
    await ensureUploadsDir();
    const files = await fs.readdir(directory);
    const fileInfos: FileInfo[] = [];

    for (const file of files) {
      const fullPath: string = path.join(directory, file);
      const stats = await fs.stat(fullPath);

      fileInfos.push({
        name: file,
        path: fullPath,
        size: stats.size,
        isDirectory: stats.isDirectory(),
        created: stats.birthtime,
        modified: stats.mtime
      });
    }

    return fileInfos;
  } catch (err) {
    throw new Error(
      `Failed to list files: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

export async function readFileContent(filePath: string): Promise<string> {
  try {
    const fullPath: string = path.join(UPLOADS_DIR, path.basename(filePath));
    const content = await fs.readFile(fullPath, 'utf-8');
    return content;
  } catch (err) {
    throw new Error(
      `Failed to read file: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

export async function writeFile(filename: string, content: string): Promise<void> {
  try {
    await ensureUploadsDir();
    const fullPath: string = path.join(UPLOADS_DIR, path.basename(filename));
    await fs.writeFile(fullPath, content, 'utf-8');
  } catch (err) {
    throw new Error(
      `Failed to write file: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

export async function deleteFile(filename: string): Promise<void> {
  try {
    const fullPath: string = path.join(UPLOADS_DIR, path.basename(filename));
    const stats = await fs.stat(fullPath);

    if (stats.isDirectory()) {
      throw new Error('Cannot delete directories');
    }

    await fs.unlink(fullPath);
  } catch (err) {
    throw new Error(
      `Failed to delete file: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

export async function getFileStats(filename: string): Promise<{
  name: string;
  size: number;
  isDirectory: boolean;
  created: Date;
  modified: Date;
  accessed: Date;
  permissions: string;
}> {
  try {
    const fullPath: string = path.join(UPLOADS_DIR, path.basename(filename));
    const stats = await fs.stat(fullPath);

    return {
      name: filename,
      size: stats.size,
      isDirectory: stats.isDirectory(),
      created: stats.birthtime,
      modified: stats.mtime,
      accessed: stats.atime,
      permissions: stats.mode.toString(8)
    };
  } catch (err) {
    throw new Error(
      `Failed to get file stats: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}

export async function moveFile(oldName: string, newName: string): Promise<void> {
  try {
    const oldPath: string = path.join(UPLOADS_DIR, path.basename(oldName));
    const newPath: string = path.join(UPLOADS_DIR, path.basename(newName));
    await fs.rename(oldPath, newPath);
  } catch (err) {
    throw new Error(
      `Failed to move file: ${err instanceof Error ? err.message : String(err)}`
    );
  }
}
