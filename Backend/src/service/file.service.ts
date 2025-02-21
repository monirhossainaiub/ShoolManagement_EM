// src/service/file.service.ts
import { UploadedFile } from 'express-fileupload';
import FileRepository from '../repository/file.repository';
import { File } from '../model/file.model';

export class FileService {
  private static fileService: FileService;
  private fileRepository = FileRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.fileService) {
      this.fileService = new FileService();
    }
    return this.fileService;
  }

  async uploadFiles(files: UploadedFile | UploadedFile[], transaction?: any): Promise<number[]> {
    // Convert single file to an array
    const filesArray = Array.isArray(files) ? files : [files];

    const fileData = filesArray.map(file => ({
      filename: file.name,
      mimetype: file.mimetype,
      size: file.size,
      content: file.data, // Binary data
    }));

    const savedFiles = await this.fileRepository.createMultiple(fileData, transaction);
    return savedFiles.map(file => file.id); // Return array of file IDs
  }

  async deleteFile(id: number, transaction?: any): Promise<boolean> {
    return this.fileRepository.delete(id, transaction);
  }

  async deleteFiles(ids: number[], transaction?: any): Promise<boolean> {
    return this.fileRepository.deleteMultiple(ids, transaction);
  }

  async getFileById(id: number): Promise<File | null> {
    return this.fileRepository.findById(id);
  }
}

export default FileService;