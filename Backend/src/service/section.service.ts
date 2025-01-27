import { Section } from '../model/section.model';
import SectionRepository from '../repository/section.repository';

class SectionService {
  private static sectionService: SectionService;
  private sectionRepository = SectionRepository.getInstance();

  private constructor() {}

  public static getInstance() {
    if (!this.sectionService) {
      this.sectionService = new SectionService();
    }
    return this.sectionService;
  }

  public async getAll(active?: boolean): Promise<Section[]> {
    return await this.sectionRepository.getAll(active);
  }

  public async getById(id: number): Promise<Section | null> {
    return await this.sectionRepository.getById(id);
  }

  public async create(section: Section): Promise<Section | null> {
    return await this.sectionRepository.create(section);
  }

  public async update(id: number, section: Section): Promise<Section | null> {
    return await this.sectionRepository.update(id, section);
  }

  public async delete(id: number): Promise<boolean> {
    return await this.sectionRepository.delete(id);
  }
  
  public async isExist(name: string, id?: number): Promise<boolean>{
    return await this.sectionRepository.isExist(name, id);
  }
}

export default SectionService;
