import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import ExpenseService from "../service/expense.service";

namespace ExpenseController {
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

    // Check if the expense with the same transactionRef already exists
    const isExist = await ExpenseService.getInstance().isExist(
      req.body.transactionRef
    );
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["An expense with this transaction reference already exists"],
            "Conflict: Duplicate transaction reference"
          )
        );
    }

    // Create the expense
    const result = await ExpenseService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Expense created successfully"));
  });

  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const results = await ExpenseService.getInstance().getAll();
    res
      .status(200)
      .json(createResponse(true, results, [], "Expenses fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid expense ID"], "Bad request")
        );
    }
    const result = await ExpenseService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Expense not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Expense fetched successfully"));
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
            ["Invalid expense ID"],
            "Invalid input data"
          )
        );
    }

    const item = await ExpenseService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`Expense not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the expense already exists (excluding the current ID)
    const isExist = await ExpenseService.getInstance().isExist(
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
            ["An expense with this transaction reference already exists"],
            "Conflict: Duplicate transaction reference"
          )
        );
    }

    // Find and update the expense
    const result = await ExpenseService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Expense updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Expense update failed"],
            "Expense not found"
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
            createResponse(false, null, ["Invalid expense ID"], "Bad request")
          );
      }

      const item = await ExpenseService.getInstance().getById(id);
      if (!item) {
        return res
          .status(404)
          .json(
            createResponse(
              false,
              null,
              [`Expense not found by ID ${id}`],
              "Not Found"
            )
          );
      }

      const result = await ExpenseService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Expense deleted successfully"));
    }
  );
}

export default ExpenseController;
