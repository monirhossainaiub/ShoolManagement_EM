import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import HostelRoomService from "../service/hostel-room.service";

namespace HostelRoomController {
  export const create = asyncHandler(async (req: Request, res: Response) => {
    // Validate input
    const {
      number,
      hostelId,
      roomTypeId,
      numberOfBed,
      costPerBed,
      description,
    } = req.body;

    if (!number) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            [
              "Invalid input data. Ensure all required fields are provided and valid.",
            ],
            "Invalid input data"
          )
        );
    }

    const roomNumber = parseInt(number, 10);
    // Check if the hostel room already exists
    const isExist = await HostelRoomService.getInstance().isExist(roomNumber);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A hostel room with this number already exists."],
            "Conflict: Duplicate hostel room number"
          )
        );
    }

    // Create the hostel room
    const result = await HostelRoomService.getInstance().create(req.body);
    res
      .status(201)
      .json(
        createResponse(true, result, [], "Hostel room created successfully")
      );
  });

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const results = await HostelRoomService.getInstance().getAll();
    res
      .status(200)
      .json(
        createResponse(true, results, [], "Hostel rooms fetched successfully")
      );
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid hostel room ID"], "Bad request")
        );
    }
    const result = await HostelRoomService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(
          createResponse(false, null, ["Hostel room not found"], "Not Found")
        );
    }
    res
      .status(200)
      .json(
        createResponse(true, result, [], "Hostel room fetched successfully")
      );
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const {
      number,
      hostelId,
      roomTypeId,
      numberOfBed,
      costPerBed,
      description,
    } = req.body;
    const id = parseInt(req.body.id);

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid hostel room ID"],
            "Invalid input data"
          )
        );
    }

    // Validate required fields
    if (!number) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            [
              "Invalid input data. Ensure all required fields are provided and valid.",
            ],
            "Invalid input data"
          )
        );
    }

    const item = await HostelRoomService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Hostel room not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the hostel room already exists (excluding the current ID)
    const roomNumber = parseInt(number, 10);
    const isExist = await HostelRoomService.getInstance().isExist(
      roomNumber,
      id
    );
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A hostel room with this number already exists."],
            "Conflict: Duplicate hostel room number"
          )
        );
    }

    // Update the hostel room
    const result = await HostelRoomService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(
          createResponse(true, result, [], "Hostel room updated successfully")
        );
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Hostel room update failed"],
            "Hostel room not found"
          )
        );
    }
  });

  export const deleteById = asyncHandler(
    async (req: Request, res: Response) => {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res
          .status(400)
          .json(
            createResponse(
              false,
              null,
              ["Invalid hostel room ID"],
              "Bad request"
            )
          );
      }

      const item = await HostelRoomService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Hostel room not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await HostelRoomService.getInstance().delete(id);
      res
        .status(200)
        .json(
          createResponse(true, result, [], "Hostel room deleted successfully")
        );
    }
  );
}

export default HostelRoomController;
