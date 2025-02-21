// src/repository/file.repository.ts
import { File } from '../model/file.model';
import { Optional } from 'sequelize';

export class FileRepository {
  private static fileRepository: FileRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.fileRepository) {
      this.fileRepository = new FileRepository();
    }
    return this.fileRepository;
  }

  async create(fileData: Partial<File>, transaction?: any): Promise<File> {
    const result = await File.create(fileData as Optional<any, "id">, { transaction });
    return result.get() as File;
  }

  async createMultiple(files: Partial<File>[], transaction?: any): Promise<File[]> {
    const results = await File.bulkCreate(files, { transaction });
    return results.map(file => file.get() as File);
  }

  async delete(id: number, transaction?: any): Promise<boolean> {
    const deletedRows = await File.destroy({ where: { id }, transaction });
    return deletedRows > 0;
  }

  async deleteMultiple(ids: number[], transaction?: any): Promise<boolean> {
    const deletedRows = await File.destroy({ where: { id: ids }, transaction });
    return deletedRows > 0;
  }

  async findById(id: number): Promise<File | null> {
    const result = await File.findByPk(id);
    return result?.get() as File;
  }
}

export default FileRepository;