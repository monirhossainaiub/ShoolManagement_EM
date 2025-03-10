import { Op, Optional } from "sequelize";
import { HostelRoom } from "../model/hostel-room.model";
import { Hostel } from "../model/hostel.model";
import { RoomType } from "../model/room-type.model";

class HostelRoomRepository {
  private static hostelRoomRepository: HostelRoomRepository;

  private constructor() {}

  // Singleton pattern to ensure only one instance of the repository
  public static getInstance(): HostelRoomRepository {
    if (!this.hostelRoomRepository) {
      this.hostelRoomRepository = new HostelRoomRepository();
    }
    return this.hostelRoomRepository;
  }

  // Get all hostel entries
public async getAll(): Promise<any[]> {
    const results = await HostelRoom.findAll({
      include: [
        {
          model: Hostel,
          as: "hostel", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
        {
          model: RoomType,
          as: "roomType", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
      ],
      order: [["number", "ASC"]],
      raw: true, // Return plain objects
      nest: true, // Ensure nested data is properly structured
    });
    let finalResult = results.map((hostelRoom) => ({
      ...hostelRoom,
      hostelName: hostelRoom.hostel?.name || null,
      hostel: undefined, // Remove nested hostel
      roomTypeName: hostelRoom.roomType?.name || null,
      roomType: undefined, // Remove nested hostel
    }));

    console.log(finalResult);
    return finalResult;
  }

  // Get a single hostel entry by its ID
public async getById(id: number): Promise<any | null> {
    const result = await HostelRoom.findByPk(id, {
      include: [
        {
          model: Hostel,
          as: "hostel", // Ensure this matches the alias defined in the association
          attributes: ["id", "name"], // Fetch only necessary fields
        },
        {
          model: RoomType,
          as: "roomType", // Ensure this matches the alias defined in the association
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
          hostelName: result.hostel?.name || null,
          hostelType: undefined, // Remove nested hostelType
          RoomTypeName: result.roomType?.name || null,
          roomType: undefined, // Remove nested hostelType
        }
      : null; // Return null if no result found
  }

  // Create a new hostel entry
  public async create(hostel: Partial<HostelRoom>): Promise<HostelRoom> {
    const result = await HostelRoom.create(hostel as Optional<HostelRoom, "id">);
    return result.get() as HostelRoom; // Return the created plain object
  }

  // Update an existing hostel entry by ID
  public async update(
    id: number,
    hostel: Partial<HostelRoom>
  ): Promise<HostelRoom | null> {
    const [rowsUpdated] = await HostelRoom.update(hostel, { where: { id } });

    // Check if any row was updated
    if (rowsUpdated > 0) {
      const updatedHostel = await HostelRoom.findByPk(id);
      return updatedHostel ? (updatedHostel.get() as HostelRoom) : null;
    }
    return null; // No rows were updated
  }

  // Soft delete an hostel entry by ID
  public async delete(id: number): Promise<boolean> {
    const hostel = await HostelRoom.findByPk(id);
    if (hostel) {
      await hostel.destroy(); // Soft deletes the entry
      return true;
    }
    return false;
  }

  // Check if an hostel entry with the same transaction reference exists, optionally excluding a specific ID
  public async isExist(number: number, id?: number): Promise<boolean> {
    const existingHostel = await HostelRoom.findOne({
      where: {
        number,
        ...(id ? { id: { [Op.ne]: id } } : {}), // Exclude the current hostel by ID if provided
      },
    });
    return !!existingHostel; // Return true if an entry exists, otherwise false
  }
  
}

export default HostelRoomRepository;
