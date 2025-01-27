import CountryRepository from '../repository/country.repository';
import { ICountry } from '../model/country.model';

class CountryService {
  static countryService: CountryService;
  countryRepository = CountryRepository.getInstance();

  private constructor() {}

  public static getInstance() { 
    if (!this.countryService) {
      this.countryService = new CountryService();
    }
    return this.countryService;
  }

  public async getCountries(): Promise<ICountry[]> {
    return await this.countryRepository.getCountries();
  }

  public async getCountry(id: number): Promise<ICountry | null> {
    return await this.countryRepository.getCountry(id);
  }

  public async createCountry(country: ICountry): Promise<ICountry | null> {
    return await this.countryRepository.createCountry(country);
  }

  public async updateCountry(id: number, country: ICountry): Promise<ICountry | null> {
    return await this.countryRepository.updateCountry(id, country)
  }

  public async deleteCountry(id: number): Promise<boolean> {
    return await this.countryRepository.deleteCountry(id);
  }
}

export default CountryService;


