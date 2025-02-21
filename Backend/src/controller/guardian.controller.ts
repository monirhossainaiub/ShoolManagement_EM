import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import GuardianService from "../service/guardian.service";
import { UploadedFile } from "express-fileupload";

namespace GuardianController {
    export const create = asyncHandler(async (req: Request, res: Response) => {
        console.log('Received guardian data:', req.body);
        console.log('Received files:', req.files);
    
        if (!req.body.firstName) {
            return res.status(400).json(
                createResponse(false, null, ["First name and phone are required."], "Invalid input data")
            );
        }
    
        // Handle single and multiple file uploads properly
        let files: UploadedFile[] = [];
        if (req.files?.files) {
            if (Array.isArray(req.files.files)) {
                files = req.files.files; // Multiple files
            } else {
                files = [req.files.files]; // Single file as an array
            }
        }
    
        try {
            const result = await GuardianService.getInstance().create(req.body, files);
            res.status(201).json(createResponse(true, result, [], "Guardian created successfully"));
        } catch (error: any) {
            console.error("Error creating guardian:", error);
            res.status(500).json(createResponse(false, null, [error.message], "Internal Server Error"));
        }
    });
    
//   export const create = asyncHandler(async (req: Request, res: Response) => {
//     // Validate input
    
//     console.log('files', req.files); // Log the uploaded files
//     if (
//       !req.body.firstName) {
//       return res
//         .status(400)
//         .json(
//           createResponse(
//             false,
//             null,
//             ["First name and phone are required."],
//             "Invalid input data"
//           )
//         );
//     }

//     // Check if the guardian already exists
//     // const isExist = await GuardianService.getInstance().isExist(
//     //   req.body.firstName,
//     //   req.body.lastName,
//     //   req.body.phone
//     // );
//     // if (isExist) {
//     //   return res
//     //     .status(409) // Conflict status code
//     //     .json(
//     //       createResponse(
//     //         false,
//     //         null,
//     //         ["A guardian with this name and phone already exists"],
//     //         "Conflict: Duplicate guardian"
//     //       )
//     //     );
//     // }

//     // Create the guardian
//     const files = req.files?.files as UploadedFile[] || [];
//     const result = await GuardianService.getInstance().create(req.body, files);
//     res
//       .status(201)
//       .json(createResponse(true, result, [], "Guardian created successfully"));
//   });

//   export const getAll = asyncHandler(async (req: Request, res: Response) => {
//     const results = await GuardianService.getInstance().getAll();
//     res
//       .status(200)
//       .json(createResponse(true, results, [], "Guardians fetched successfully"));
//   });

//   export const getById = asyncHandler(async (req: Request, res: Response) => {
//     const id = parseInt(req.params.id);
//     if (isNaN(id)) {
//       return res
//         .status(400)
//         .json(createResponse(false, null, ["Invalid guardian ID"], "Bad request"));
//     }
//     const result = await GuardianService.getInstance().getById(id);
//     if (!result) {
//       return res
//         .status(404)
//         .json(createResponse(false, null, ["Guardian not found"], "Not Found"));
//     }
//     res
//       .status(200)
//       .json(createResponse(true, result, [], "Guardian fetched successfully"));
//   });

//   export const update = asyncHandler(async (req: Request, res: Response) => {
//     const id = parseInt(req.params.id);
//     const { firstName, phone } = req.body;

//     // Validate the input
//     if (!firstName || typeof firstName !== "string" || !phone || typeof phone !== "string") {
//       return res
//         .status(400)
//         .json(createResponse(false, null, ["First name and phone are required."]));
//     }

//     if (isNaN(id)) {
//       return res
//         .status(400)
//         .json(
//           createResponse(
//             false,
//             null,
//             ["Invalid guardian ID"],
//             "Invalid input data"
//           )
//         );
//     }

//     const item = await GuardianService.getInstance().getById(id);
//     if (!item) {
//       return res
//         .status(404)
//         .json(
//           createResponse(
//             false,
//             null,
//             [`Guardian not found by ID ${id}`],
//             "Not Found"
//           )
//         );
//     }

//     // Check if the guardian already exists
//     const isExist = await GuardianService.getInstance().isExist(
//       req.body.firstName,
//       req.body.lastName,
//       req.body.phone,
//       id
//     );
//     if (isExist) {
//       return res
//         .status(409) // Conflict status code
//         .json(
//           createResponse(
//             false,
//             null,
//             ["A guardian with this name and phone already exists"],
//             "Conflict: Duplicate guardian"
//           )
//         );
//     }

//     // Update the guardian
//     const files = req.files?.files as UploadedFile[] || [];
//     const filesToRemove = req.body.filesToRemove as number[] || [];
//     const result = await GuardianService.getInstance().update(id, req.body, files, filesToRemove);

//     if (result) {
//       return res
//         .status(200)
//         .json(createResponse(true, result, [], "Guardian updated successfully"));
//     } else {
//       return res
//         .status(404)
//         .json(
//           createResponse(
//             false,
//             null,
//             ["Guardian not found"],
//             "Guardian update failed"
//           )
//         );
//     }
//   });

//   export const deleteById = asyncHandler(
//     async (req: Request, res: Response) => {
//       const id = parseInt(req.params.id);
//       if (isNaN(id)) {
//         return res
//           .status(400)
//           .json(
//             createResponse(false, null, ["Invalid guardian ID"], "Bad request")
//           );
//       }

//       const item = await GuardianService.getInstance().getById(id);
//       if (!item) {
//         return res
//           .status(404)
//           .json(
//             createResponse(
//               false,
//               null,
//               [`Guardian not found by ID ${id}`],
//               "Not Found"
//             )
//           );
//       }

//       const result = await GuardianService.getInstance().delete(id);
//       res
//         .status(200)
//         .json(createResponse(true, result, [], "Guardian deleted successfully"));
//     }
//   );
}

export default GuardianController;