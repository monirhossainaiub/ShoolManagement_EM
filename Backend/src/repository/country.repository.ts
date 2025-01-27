import { Optional } from "sequelize";
import Country, { ICountry } from "../model/country.model";

class CountryRepository {
  private static countryRepository: CountryRepository;

  private constructor() {}

  public static getInstance() {
    if (!this.countryRepository) {
      this.countryRepository = new CountryRepository();
    }
    return this.countryRepository;
  }

  public async getCountries(): Promise<ICountry[]> {
    let countryList: ICountry[] = [];
    try {
      let countries = await Country.findAll();
      countryList = countries.map((country: any) => country.get() as ICountry); // Convert Sequelize model to IUser
      return countryList;
    } catch (error) {
      console.log(error);
      throw new Error("Error fetching countries");
    }
  }

  public async getCountry(id: number): Promise<ICountry | null> {
    try {
      const country = await Country.findByPk(id);
      return country?.get() as ICountry;
    } catch (error) {
      console.error("Error fetching country:", error); // Log the error for debugging
      throw new Error("Error fetching country"); // Rethrow a custom error message
    }
  }

  public async createCountry(country: ICountry): Promise<ICountry | null> {
    try {
      console.log(country);
      const newCountry = await Country.create(country as Optional<ICountry, 'id'>);
      return newCountry.get() as ICountry;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  public async updateCountry(
    id: number,
    country: ICountry
  ): Promise<ICountry | null> {
    try {
      let result;
      let countrydb = await Country.findByPk(id); // Find the country by its primary key

      if (countrydb) {
        // Update the country using the correct id and the name fro m the body
        result = await Country.update(
          { name: country.name }, // Updating the country name
          { where: { id: id } } // Use 'id' instead of 'country.id'
        );
      }

      return result ? { id, name: country.name } : null; // Return the updated country or null
    } catch (error) {
      console.error("Error updating country:", error);
      throw new Error("Error updating country");
    }
  }

  public async deleteCountry(id: number): Promise<boolean> {
    try {
      const country = await Country.findByPk(id);
      if (country) {
        await Country.destroy({ where: { id } });
        return true;
      }
      return false;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  
}

export default CountryRepository;
