import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import ShiftService from "../service/shift.service";

namespace ShiftController {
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
            ["Shift name is required."],
            "Invalid input data"
          )
        );
    }

    // Check if the shift already exists
    const isExist = await ShiftService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A shift with this name already exists"],
            "Conflict: Duplicate shift name"
          )
        );
    }

    // Create the shift
    const result = await ShiftService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Shift created successfully"));
  });

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
    const results = await ShiftService.getInstance().getAll(active);
    console.log(results);
    res
      .status(200)
      .json(createResponse(true, results, [], "Shifts fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid shift ID"], "Bad request"));
    }
    const result = await ShiftService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Shift not found by ID ${id}`],
            "Not Found"
          )
        );
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Shift fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["Shift name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid shift ID"],
            "Invalid input data"
          )
        );
    }
    
    const item = await ShiftService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Shift not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the shift already exists
    const isExist = await ShiftService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A shift with this name already exists"],
            "Conflict: Duplicate shift name"
          )
        );
    }
    
    // Find and update the shift
    const result = await ShiftService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Shift updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Shift not found"],
            "Shift update failed"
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
            createResponse(false, null, ["Invalid shift ID"], "Bad request")
          );
      }
      const item = await ShiftService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Shift not found by ID ${id}`],
              "Not Found"
            )
          );
      }
      const result = await ShiftService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Shift deleted successfully"));
    }
  );
}

export default ShiftController;
