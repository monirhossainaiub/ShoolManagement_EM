import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import FeeHeadService from "../service/fee-head.service";


namespace FeeHeadController {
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
            ["FeeHead name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the feeHead already exists
    const isExist = await FeeHeadService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A feeHead with this name already exists"],
            "Conflict: Duplicate feeHead name"
          )
        );
    }
  
    // Create the feeHead
    const result = await FeeHeadService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "FeeHead created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await FeeHeadService.getInstance().getAll(active);
    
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
  
    const results = await FeeHeadService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid feeHead ID"], "Bad request"));
    }
    const result = await FeeHeadService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["FeeHead not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "FeeHead fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["FeeHead name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid feeHead ID"],
            "Invalid input data"
          )
        );
    }

    const item = await FeeHeadService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`FeeHead not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the feeHead already exists
    const isExist = await FeeHeadService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A feeHead with this name already exists"],
            "Conflict: Duplicate feeHead name"
          )
        );
    }
    
    // Find and update the feeHead
    const result = await FeeHeadService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "FeeHead updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["FeeHead not found"],
            "FeeHead update failed"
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
            createResponse(false, null, ["Invalid feeHead ID"], "Bad request")
          );
      }

      const item = await FeeHeadService.getInstance().getById(id);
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

      const result = await FeeHeadService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "FeeHead deleted successfully"));
    }
  );
}

export default FeeHeadController;
