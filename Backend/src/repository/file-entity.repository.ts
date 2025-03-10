import { Op, Optional } from "sequelize";
import { EntityFile } from "../model/file-entity.model";
import { EntityType } from "../model/enums/entity-type.enum";

class EntityFileRepository {
  private static entityFileRepository: EntityFileRepository;

  private constructor() {}

  public static getInstance(): EntityFileRepository {
    if (!this.entityFileRepository) {
      this.entityFileRepository = new EntityFileRepository();
    }
    return this.entityFileRepository;
  }

  async create(entityFileData: Partial<EntityFile>, transaction?: any): Promise<EntityFile> {
    const result = await EntityFile.create(entityFileData, { transaction });
    return result.get() as EntityFile;
  }

  async bulkCreate(entityFileData: Partial<EntityFile>[], transaction?: any): Promise<EntityFile[]> {
    const results = await EntityFile.bulkCreate(entityFileData, { transaction });
    console.log('association results', results); // Log the created entity files
    return results.map((ef) => ef.get() as EntityFile);
  }

  async delete(entityId: number, entityType: EntityType, fileId: number, transaction?: any): Promise<boolean> {
    const deletedRows = await EntityFile.destroy({
      where: { entityId, entityType, fileId },
      transaction,
    });
    return deletedRows > 0;
  }

  async deleteByEntity(entityId: number, entityType: EntityType, transaction?: any): Promise<boolean> {
    const deletedRows = await EntityFile.destroy({
      where: { entityId, entityType },
      transaction,
    });
    return deletedRows > 0;
  }

  async findByEntity(entityId: number, entityType: EntityType): Promise<EntityFile[]> {
    const results = await EntityFile.findAll({
      where: { entityId, entityType },
    });
    return results.map((ef) => ef.get() as EntityFile);
  }
}

export default EntityFileRepository;