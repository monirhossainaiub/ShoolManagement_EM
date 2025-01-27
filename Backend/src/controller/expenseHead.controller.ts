import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import ExpenseHeadService from "../service/expenseHead.service";

namespace ExpenseHeadController {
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
            ["ExpenseHead name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the expenseHead already exists
    const isExist = await ExpenseHeadService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A expenseHead with this name already exists"],
            "Conflict: Duplicate expenseHead name"
          )
        );
    }
  
    // Create the expenseHead
    const result = await ExpenseHeadService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "ExpenseHead created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await ExpenseHeadService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid expenseHead ID"], "Bad request"));
    }
    const result = await ExpenseHeadService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["ExpenseHead not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "ExpenseHead fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["ExpenseHead name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid expenseHead ID"],
            "Invalid input data"
          )
        );
    }

    const item = await ExpenseHeadService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`ExpenseHead not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the expenseHead already exists
    const isExist = await ExpenseHeadService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A expenseHead with this name already exists"],
            "Conflict: Duplicate expenseHead name"
          )
        );
    }
    
    // Find and update the expenseHead
    const result = await ExpenseHeadService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "ExpenseHead updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["ExpenseHead not found"],
            "ExpenseHead update failed"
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
            createResponse(false, null, ["Invalid expenseHead ID"], "Bad request")
          );
      }

      const item = await ExpenseHeadService.getInstance().getById(id);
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

      const result = await ExpenseHeadService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "ExpenseHead deleted successfully"));
    }
  );
}

export default ExpenseHeadController;
