import { Op, Optional } from "sequelize";
import { HostelType } from "../model/hostel-type.model";
import { Hostel } from "../model/hostel.model";

class HostelRepository {
  private static hostelRepository: HostelRepository;

  private constructor() {}

  // Singleton pattern to ensure only one instance of the repository
  public static getInstance(): HostelRepository {
    if (!this.hostelRepository) {
      this.hostelRepository = new HostelRepository();
    }
    return this.hostelRepository;
  }

  // Get all hostel entries
public async getAll(): Promise<any[]> {
    const results = await Hostel.findAll({
      include: [
        {
          model: HostelType,
          as: "hostelType", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
      ],
      order: [["name", "ASC"]],
      raw: true, // Return plain objects
      nest: true, // Ensure nested data is properly structured
    });
    console.log('.................')
    console.log(results);
    return results.map((hostel) => ({
      ...hostel,
      hostelTypeName: hostel.hostelType?.name || null,
      hostelType: undefined, // Remove nested hostelType
    }));
  }

  // Get a single hostel entry by its ID
public async getById(id: number): Promise<any | null> {
    const result = await Hostel.findByPk(id, {
      include: [
        {
          model: HostelType,
          as: "hostelType", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
      ],
      raw: true, // Return plain objects
      nest: true, // Ensure nested data is properly structured
    });

    // If result is found, return mapped result
    return result
      ? {
          ...result,
          hostelTypeName: result.hostelType?.name || null,
          hostelType: undefined, // Remove nested hostelType
        }
      : null; // Return null if no result found
  }

  // Create a new hostel entry
  public async create(hostel: Partial<Hostel>): Promise<Hostel> {
    const result = await Hostel.create(hostel as Optional<Hostel, "id">);
    return result.get() as Hostel; // Return the created plain object
  }

  // Update an existing hostel entry by ID
  public async update(
    id: number,
    hostel: Partial<Hostel>
  ): Promise<Hostel | null> {
    const [rowsUpdated] = await Hostel.update(hostel, { where: { id } });

    // Check if any row was updated
    if (rowsUpdated > 0) {
      const updatedHostel = await Hostel.findByPk(id);
      return updatedHostel ? (updatedHostel.get() as Hostel) : null;
    }
    return null; // No rows were updated
  }

  // Soft delete an hostel entry by ID
  public async delete(id: number): Promise<boolean> {
    const hostel = await Hostel.findByPk(id);
    if (hostel) {
      await hostel.destroy(); // Soft deletes the entry
      return true;
    }
    return false;
  }

  // Check if an hostel entry with the same transaction reference exists, optionally excluding a specific ID
  public async isExist(name: string, id?: number): Promise<boolean> {
    const existingHostel = await Hostel.findOne({
      where: {
        name,
        ...(id ? { id: { [Op.ne]: id } } : {}), // Exclude the current hostel by ID if provided
      },
    });
    return !!existingHostel; // Return true if an entry exists, otherwise false
  }
  
}

export default HostelRepository;
