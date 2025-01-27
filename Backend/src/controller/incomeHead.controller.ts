import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import IncomeHeadService from "../service/incomeHead.service";

namespace IncomeHeadController {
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
            ["IncomeHead name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the incomeHead already exists
    const isExist = await IncomeHeadService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A incomeHead with this name already exists"],
            "Conflict: Duplicate incomeHead name"
          )
        );
    }
  
    // Create the incomeHead
    const result = await IncomeHeadService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "IncomeHead created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await IncomeHeadService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid incomeHead ID"], "Bad request"));
    }
    const result = await IncomeHeadService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["IncomeHead not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "IncomeHead fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["IncomeHead name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid incomeHead ID"],
            "Invalid input data"
          )
        );
    }

    const item = await IncomeHeadService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`IncomeHead not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the incomeHead already exists
    const isExist = await IncomeHeadService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A incomeHead with this name already exists"],
            "Conflict: Duplicate incomeHead name"
          )
        );
    }
    
    // Find and update the incomeHead
    const result = await IncomeHeadService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "IncomeHead updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["IncomeHead not found"],
            "IncomeHead update failed"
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
            createResponse(false, null, ["Invalid incomeHead ID"], "Bad request")
          );
      }

      const item = await IncomeHeadService.getInstance().getById(id);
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

      const result = await IncomeHeadService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "IncomeHead deleted successfully"));
    }
  );
}

export default IncomeHeadController;
