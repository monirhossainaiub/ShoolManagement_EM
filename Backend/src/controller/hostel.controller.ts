import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import HostelService from "../service/hostel.service";

namespace HostelController {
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
            ["Hostel name is required."],
            "Invalid input data"
          )
        );
    }

    // Check if the department already exists
    const isExist = await HostelService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A hostel with this name already exists"],
            "Conflict: Duplicate hostel name"
          )
        );
    }
 
    // Create the hostel
    const result = await HostelService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Hostel created successfully"));
  });

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const results = await HostelService.getInstance().getAll();
    res
      .status(200)
      .json(createResponse(true, results, [], "Hostels fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid hostel ID"], "Bad request")
        );
    }
    const result = await HostelService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Hostel not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Hostel fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid hostel ID"],
            "Invalid input data"
          )
        );
    }

    const item = await HostelService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Hostel not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the hostel already exists (excluding the current ID)
    const isExist = await HostelService.getInstance().isExist(
      name,
      id
    );
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["hostel with this name already exists"],
            "Conflict: Duplicate name reference"
          )
        );
    }

    // Find and update the hostel
    const result = await HostelService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Hostel updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Hostel update failed"],
            "Hostel not found"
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
            createResponse(false, null, ["Invalid hostel ID"], "Bad request")
          );
      }

      const item = await HostelService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Hostel not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await HostelService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Hostel deleted successfully"));
    }
  );
}

export default HostelController;
