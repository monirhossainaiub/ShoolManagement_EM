import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import IncomeService from "../service/income.service";

namespace IncomeController {
  export const create = asyncHandler(async (req: Request, res: Response) => {
    // Validate input
    if (
      req.body.amount == null || // Checks for null or undefined
      typeof req.body.amount !== "number" || // Ensures it is a number
      req.body.amount <= 0 // Ensures it is a positive number greater than 0
    ) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Amount is required and must be a positive number."],
            "Invalid input data"
          )
        );
    }

    if (!req.body.date) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Date is required."],
            "Invalid input data"
          )
        );
    }

    // Check if the income with the same transactionRef already exists
    const isExist = await IncomeService.getInstance().isExist(
      req.body.transactionRef
    );
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["An income with this transaction reference already exists"],
            "Conflict: Duplicate transaction reference"
          )
        );
    }

    // Create the income
    const result = await IncomeService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Income created successfully"));
  });

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const results = await IncomeService.getInstance().getAll();
    res
      .status(200)
      .json(createResponse(true, results, [], "Incomes fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid income ID"], "Bad request")
        );
    }
    const result = await IncomeService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Income not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Income fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { amount, transactionRef } = req.body;
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid income ID"],
            "Invalid input data"
          )
        );
    }

    const item = await IncomeService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Income not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the income already exists (excluding the current ID)
    const isExist = await IncomeService.getInstance().isExist(
      transactionRef,
      id
    );
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["An income with this transaction reference already exists"],
            "Conflict: Duplicate transaction reference"
          )
        );
    }

    // Find and update the income
    const result = await IncomeService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Income updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Income update failed"],
            "Income not found"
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
            createResponse(false, null, ["Invalid income ID"], "Bad request")
          );
      }

      const item = await IncomeService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Income not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await IncomeService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Income deleted successfully"));
    }
  );
}

export default IncomeController;
