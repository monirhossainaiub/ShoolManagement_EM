import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import RoomTypeService from "../service/room-type.service";



namespace RoomTypeController {
  export const create = asyncHandler(async (req: Request, res: Response) => {
    // Validate input
    if (
      !req.body.name ||
      typeof req.body.name !== "string" ||
      !req.body.name.trim()
    ) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["RoomType name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the roomType already exists
    const isExist = await RoomTypeService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A roomType with this name already exists"],
            "Conflict: Duplicate roomType name"
          )
        );
    }
  
    // Create the roomType
    const result = await RoomTypeService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "RoomType created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await RoomTypeService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getAllByActive = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.body.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await RoomTypeService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid roomType ID"], "Bad request"));
    }
    const result = await RoomTypeService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["RoomType not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "RoomType fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["RoomType name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid roomType ID"],
            "Invalid input data"
          )
        );
    }

    const item = await RoomTypeService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`RoomType not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the roomType already exists
    const isExist = await RoomTypeService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A roomType with this name already exists"],
            "Conflict: Duplicate roomType name"
          )
        );
    }
    
    // Find and update the roomType
    const result = await RoomTypeService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "RoomType updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["RoomType not found"],
            "RoomType update failed"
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
            createResponse(false, null, ["Invalid roomType ID"], "Bad request")
          );
      }

      const item = await RoomTypeService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Secttion not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await RoomTypeService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "RoomType deleted successfully"));
    }
  );
}

export default RoomTypeController;
