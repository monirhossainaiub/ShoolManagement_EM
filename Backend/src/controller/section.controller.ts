import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import SectionService from "../service/section.service";

namespace SectionController {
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
            ["Section name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the section already exists
    const isExist = await SectionService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A section with this name already exists"],
            "Conflict: Duplicate section name"
          )
        );
    }
  
    // Create the section
    const result = await SectionService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Section created successfully"));
  });
  

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
    const results = await SectionService.getInstance().getAll(active);
    res
      .status(200)
      .json(createResponse(true, results, [], "Sections fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid section ID"], "Bad request"));
    }
    const result = await SectionService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Section not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Section fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["Section name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid section ID"],
            "Invalid input data"
          )
        );
    }

    const item = await SectionService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Section not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the section already exists
    const isExist = await SectionService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A section with this name already exists"],
            "Conflict: Duplicate section name"
          )
        );
    }
    
    // Find and update the section
    const result = await SectionService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Section updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Section not found"],
            "Section update failed"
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
            createResponse(false, null, ["Invalid section ID"], "Bad request")
          );
      }

      const item = await SectionService.getInstance().getById(id);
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

      const result = await SectionService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Section deleted successfully"));
    }
  );
}

export default SectionController;
