import { UploadedFile } from 'express-fileupload';
import { EntityType } from '../model/enums/entity-type.enum';
import { Guardian } from '../model/guardian.model';
import sequelize from '../manager/db.manager';
import FileService from './file.service';
import GuardianRepository from '../repository/gurdian.repository';
import EntityFileRepository from '../repository/file-entity.repository';
import { EntityFile } from '../model/file-entity.model';
import { File } from "../model/file.model";

class GuardianService {
  private static guardianService: GuardianService;
  private guardianRepository: GuardianRepository;
  private fileService: FileService;
  private entityFileRepository: EntityFileRepository;

  private constructor() {
    this.guardianRepository = GuardianRepository.getInstance();
    this.fileService = FileService.getInstance();
    this.entityFileRepository = EntityFileRepository.getInstance();
  }

  public static getInstance() {
    if (!this.guardianService) {
      this.guardianService = new GuardianService();
    }
    return this.guardianService;
  }

  public async create(
    guardianData: Partial<Guardian>,
    files?: UploadedFile[]
  ): Promise<Guardian> {
    const transaction = await sequelize.transaction(); // Start a transaction
    let fileIds: number[] = [];
    let guardian: Guardian | null = null;

    try {
      // 1. Upload files
      
      if (files && files.length > 0) {
       // fileIds = await this.fileService.uploadFiles(files);
        console.log('fileIds', fileIds); // Log the uploaded file IDs
      }

      // 2. Create guardian
      guardian = await this.guardianRepository.create(guardianData, { transaction });
      console.log('guardian', guardian);
      // 3. Link files to guardian
      if (fileIds.length > 0) {
        await this.entityFileRepository.bulkCreate(
          fileIds.map(fileId => ({
            entityId: guardian?.id,
            entityType: EntityType.Guardian, // Use the enum
            fileId,
          })),
          { transaction }
        );
      }

      await transaction.commit(); // Commit transaction
      return guardian;
    } catch (error) {
      await transaction.rollback(); // Rollback on error

      // 4. Clean up files and associations if the transaction fails
      if (fileIds.length > 0) {
        // Delete the files
        //await this.fileService.deleteFiles(fileIds);
      }
      if(guardian){
        await this.guardianRepository.delete(guardian.id);
        // Remove the associations (if any were created before the error)
        await this.entityFileRepository.deleteByEntity(guardian?.id, EntityType.Guardian);
      }

      throw error;
    }
  }

  // public async updateGuardian(
  //   id: number,
  //   guardianData: Partial<Guardian>,
  //   files?: UploadedFile[],
  //   filesToRemove?: number[]
  // ): Promise<Guardian | null> {
  //   const transaction = await sequelize.transaction(); // Start a transaction

  //   try {
  //     // 1. Remove specified files
  //     if (filesToRemove && filesToRemove.length > 0) {
  //       await this.entityFileRepository.deleteByEntity(id, EntityType.Guardian);
  //       await this.fileService.deleteFiles(filesToRemove);
  //     }

  //     // 2. Upload new files
  //     let fileIds: number[] = [];
  //     if (files && files.length > 0) {
  //       fileIds = await this.fileService.uploadFiles(files);
  //     }

  //     // 3. Update guardian
  //     const guardian = await this.guardianRepository.update(id, guardianData, { transaction });

  //     // 4. Link new files to guardian
  //     if (fileIds.length > 0) {
  //       await this.entityFileRepository.bulkCreate(
  //         fileIds.map(fileId => ({
  //           entityId: id,
  //           entityType: EntityType.Guardian, // Use the enum
  //           fileId,
  //         })),
  //         { transaction }
  //       );
  //     }

  //     await transaction.commit(); // Commit transaction
  //     return guardian;
  //   } catch (error) {
  //     await transaction.rollback(); // Rollback on error

  //     // 5. Clean up files and associations if the transaction fails
  //     if (fileIds.length > 0) {
  //       // Delete the files
  //       await this.fileService.deleteFiles(fileIds);

  //       // Remove the associations (if any were created before the error)
  //       await this.entityFileRepository.deleteByEntity(id, EntityType.Guardian);
  //     }

  //     throw error;
  //   }
  // }

  // public async getGuardianWithFiles(id: number): Promise<Guardian | null> {
  //   return Guardian.findByPk(id, {
  //     include: [
  //       {
  //         model: EntityFile,
  //         where: { entityType: EntityType.Guardian }, // Use the enum
  //         include: [{ model: File }], // Include the File model
  //       },
  //     ],
  //   });
  // }

  // async deleteGuardian(id: number): Promise<boolean> {
  //   const transaction = await sequelize.transaction(); // Start a transaction

  //   try {
  //     // 1. Fetch all associated files
  //     const entityFiles = await this.entityFileRepository.findByEntity(id, EntityType.Guardian);
  //     const fileIds = entityFiles.map(ef => ef.fileId);

  //     // 2. Remove all associations
  //     await this.entityFileRepository.deleteByEntity(id, EntityType.Guardian);

  //     // 3. Delete all associated files
  //     if (fileIds.length > 0) {
  //       await this.fileService.deleteFiles(fileIds);
  //     }

  //     // 4. Delete the guardian
  //     const deletedRows = await this.guardianRepository.delete(id);

  //     await transaction.commit(); // Commit transaction
  //     return deletedRows > 0;
  //   } catch (error) {
  //     await transaction.rollback(); // Rollback on error
  //     throw error;
  //   }
  // }
}

export default GuardianService;
