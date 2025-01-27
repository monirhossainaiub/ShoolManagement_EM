import { Request, Response } from "express";
import CountryService from "../service/country.service";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";

namespace CountryController {

    
    export const createCountry = asyncHandler(async (req: Request, res: Response) => {
        if (!req.body.name || typeof req.body.name !== "string" || !req.body.name.trim()) {
            return res.status(400).json(createResponse(false, null, ["Country name is required and must be a non-empty string"], "Invalid input data"));
        }
        const createdCountry = await CountryService.getInstance().createCountry(req.body);
        res.status(201).json(createResponse(true, createdCountry, [], "Country created successfully"));
    });

    export const getCountries = asyncHandler(async (req: Request, res: Response) => {
        const countries = await CountryService.getInstance().getCountries();
        res.status(200).json(createResponse(true, countries, [], "Countries fetched successfully"));
    });

    export const getCountry = asyncHandler(async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json(createResponse(false, null, ["Invalid country ID"], "Bad request"));
        }
        const country = await CountryService.getInstance().getCountry(id);
        if (!country) {
            return res.status(404).json(createResponse(false, null, ["Country not found"], "Not Found"));
        }
        res.status(200).json(createResponse(true, country, [], "Country fetched successfully"));
    });

    export const updateCountry = asyncHandler(async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        const { name } = req.body; // Getting the updated name from the request body

        // Validate the input
        if (!name || typeof name !== 'string') {
            return res.status(400).json(createResponse(false, null, ["Country name is required and must be a string"], "Invalid input data"));
        }

        if (isNaN(id)) {
            return res.status(400).json(createResponse(false, null, ["Invalid country ID"], "Invalid input data"));
        }

        // Find and update the country
        const updatedCountry = await CountryService.getInstance().updateCountry(id, req.body);

        if (updatedCountry) {
            return res.status(200).json(createResponse(true, updatedCountry, [], "Country updated successfully"));
        } else {
            return res.status(404).json(createResponse(false, null, ["Country not found"], "Country update failed"));
        }
    });

    export const deleteCountry = asyncHandler(async (req: Request, res: Response) => {
        const id = parseInt(req.params.id);
        if (isNaN(id)) {
            return res.status(400).json(createResponse(false, null, ["Invalid country ID"], "Bad request"));
        }
        const deletedCountry = await CountryService.getInstance().deleteCountry(id);
        res.status(200).json(createResponse(true, deletedCountry, [], "Country deleted successfully"));
    });
}

export default CountryController;
