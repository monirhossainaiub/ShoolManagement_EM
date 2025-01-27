import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import GroupService from "../service/group.service";

namespace GroupController {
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
            ["Group name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the group already exists
    const isExist = await GroupService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A group with this name already exists"],
            "Conflict: Duplicate group name"
          )
        );
    }
  
    // Create the group
    const result = await GroupService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Group created successfully"));
  });
  

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
    const results = await GroupService.getInstance().getAll(active);
    res
      .status(200)
      .json(createResponse(true, results, [], "Groups fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid group ID"], "Bad request"));
    }
    const result = await GroupService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Group not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Group fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["Group name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid group ID"],
            "Invalid input data"
          )
        );
    }

    const item = await GroupService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Group not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the group already exists
    const isExist = await GroupService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A group with this name already exists"],
            "Conflict: Duplicate group name"
          )
        );
    }

    // Find and update the group
    const result = await GroupService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Group updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Group not found"],
            "Group update failed"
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
            createResponse(false, null, ["Invalid group ID"], "Bad request")
          );
      }

      const item = await GroupService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Group not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await GroupService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Group deleted successfully"));
    }
  );
}

export default GroupController;
