import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import LeaveTypeService from "../service/leave-type.service";

namespace LeaveTypeController {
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
            ["LeaveType name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the leaveType already exists
    const isExist = await LeaveTypeService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A leaveType with this name already exists"],
            "Conflict: Duplicate leaveType name"
          )
        );
    }
  
    // Create the leaveType
    const result = await LeaveTypeService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "LeaveType created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await LeaveTypeService.getInstance().getAll(active);
    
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
  
    const results = await LeaveTypeService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid leaveType ID"], "Bad request"));
    }
    const result = await LeaveTypeService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["LeaveType not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "LeaveType fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["LeaveType name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid leaveType ID"],
            "Invalid input data"
          )
        );
    }

    const item = await LeaveTypeService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`LeaveType not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the leaveType already exists
    const isExist = await LeaveTypeService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A leaveType with this name already exists"],
            "Conflict: Duplicate leaveType name"
          )
        );
    }
    
    // Find and update the leaveType
    const result = await LeaveTypeService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "LeaveType updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["LeaveType not found"],
            "LeaveType update failed"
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
            createResponse(false, null, ["Invalid leaveType ID"], "Bad request")
          );
      }

      const item = await LeaveTypeService.getInstance().getById(id);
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

      const result = await LeaveTypeService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "LeaveType deleted successfully"));
    }
  );
}

export default LeaveTypeController;
