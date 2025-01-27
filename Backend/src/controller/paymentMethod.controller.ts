import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import PaymentMethodService from "../service/paymentMethod.service";

namespace PaymentMethodController {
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
            ["PaymentMethod name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the paymentMethod already exists
    const isExist = await PaymentMethodService.getInstance().isExist(req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A paymentMethod with this name already exists"],
            "Conflict: Duplicate paymentMethod name"
          )
        );
    }
  
    // Create the paymentMethod
    const result = await PaymentMethodService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "PaymentMethod created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
  
    const results = await PaymentMethodService.getInstance().getAll(active);
    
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
  
    const results = await PaymentMethodService.getInstance().getAll(active);
    
    res
      .status(200)
      .json(createResponse(true, results, [], "Payment Methods fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid paymentMethod ID"], "Bad request"));
    }
    const result = await PaymentMethodService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["PaymentMethod not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "PaymentMethod fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["PaymentMethod name is required."]));
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid paymentMethod ID"],
            "Invalid input data"
          )
        );
    }

    const item = await PaymentMethodService.getInstance().getById(id);
    if (!item) {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            [`PaymentMethod not found by ID ${id}`],
            "Not Found"
          )
        );
    }

    // Check if the paymentMethod already exists
    const isExist = await PaymentMethodService.getInstance().isExist(req.body.name, id);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A paymentMethod with this name already exists"],
            "Conflict: Duplicate paymentMethod name"
          )
        );
    }
    
    // Find and update the paymentMethod
    const result = await PaymentMethodService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "PaymentMethod updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["PaymentMethod not found"],
            "PaymentMethod update failed"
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
            createResponse(false, null, ["Invalid paymentMethod ID"], "Bad request")
          );
      }

      const item = await PaymentMethodService.getInstance().getById(id);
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

      const result = await PaymentMethodService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "PaymentMethod deleted successfully"));
    }
  );
}

export default PaymentMethodController;
