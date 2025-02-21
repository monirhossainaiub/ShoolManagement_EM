// src/controller/file.controller.ts
import { Request, Response } from 'express';
import { createResponse } from '../utils/response.util';
import { asyncHandler } from '../middleware/asyncHandler';
import FileService from '../service/file.service';

namespace FileController {
  export const uploadFiles = asyncHandler(async (req: Request, res: Response) => {
    const files = req.files?.files;

    if (!files) {
      return res.status(400).json(
        createResponse(
          false,
          null,
          ["No files uploaded."],
          "Invalid input data"
        )
      );
    }

    // Convert single file to an array
    const filesArray = Array.isArray(files) ? files : [files];

    const fileIds = await FileService.getInstance().uploadFiles(filesArray);
    res.status(201).json(
      createResponse(true, fileIds, [], "Files uploaded successfully")
    );
  });

  export const deleteFile = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json(
        createResponse(false, null, ["Invalid file ID"], "Bad request")
      );
    }

    const result = await FileService.getInstance().deleteFile(id);
    if (!result) {
      return res.status(404).json(
        createResponse(false, null, ["File not found"], "Not Found")
      );
    }

    res.status(200).json(
      createResponse(true, result, [], "File deleted successfully")
    );
  });

  export const getFileById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json(
        createResponse(false, null, ["Invalid file ID"], "Bad request")
      );
    }

    const file = await FileService.getInstance().getFileById(id);
    if (!file) {
      return res.status(404).json(
        createResponse(false, null, ["File not found"], "Not Found")
      );
    }

    res.status(200).json(
      createResponse(true, file, [], "File fetched successfully")
    );
  });
}

export default FileController;