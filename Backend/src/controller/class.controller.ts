import { Request, Response } from "express";
import { createResponse } from "../utils/response.util";
import { asyncHandler } from "../middleware/asyncHandler";
import ClassService from "../service/class.service";
import exp from "constants";

namespace ClassController {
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
            ["Class name is required."],
            "Invalid input data"
          )
        );
    }
  
    // Check if the class already exists
    const isExist = await ClassService.getInstance().isExist(null, req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A class with this name already exists"],
            "Conflict: Duplicate class name"
          )
        );
    }
  
    // Create the class
    const result = await ClassService.getInstance().create(req.body);
    res
      .status(201)
      .json(createResponse(true, result, [], "Class created successfully"));
  });
  
  export const getAll = asyncHandler(async (req: Request, res: Response) => {
    const activeQuery = req.query.active;
    let active: boolean | undefined;
  
    if (activeQuery !== undefined && activeQuery === "true" || activeQuery === "false") {
      active = activeQuery === "true"; // Convert the query parameter to a boolean
    }
    const results = await ClassService.getInstance().getAll(active);
    res
      .status(200)
      .json(createResponse(true, results, [], "Classs fetched successfully"));
  });

  export const getById = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid class ID"], "Bad request"));
    }
    const result = await ClassService.getInstance().getById(id);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }
    res
      .status(200)
      .json(createResponse(true, result, [], "Class fetched successfully"));
  });

  export const update = asyncHandler(async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { name } = req.body;

    // Validate the input
    if (!name || typeof name !== "string") {
      return res
        .status(400)
        .json(createResponse(false, null, ["Class name is required."]));
    }

    // Check if the class already exists
    const isExist = await ClassService.getInstance().isExist(id, req.body.name);
    if (isExist) {
      return res
        .status(409) // Conflict status code
        .json(
          createResponse(
            false,
            null,
            ["A class with this name already exists"],
            "Conflict: Duplicate class name"
          )
        );
    }

    if (isNaN(id)) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid class ID"],
            "Invalid input data"
          )
        );
    }

    // Find and update the class
    const result = await ClassService.getInstance().update(id, req.body);

    if (result) {
      return res
        .status(200)
        .json(createResponse(true, result, [], "Class updated successfully"));
    } else {
      return res
        .status(404)
        .json(
          createResponse(
            false,
            null,
            ["Class not found"],
            "Class update failed"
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
            createResponse(false, null, ["Invalid class ID"], "Bad request")
          );
      }
      const result = await ClassService.getInstance().delete(id);
      res
        .status(200)
        .json(createResponse(true, result, [], "Class deleted successfully"));
    }
  );

  //class group
  export const assignOrRemoveGroupsToClass = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
    const { groupIds } = req.body; // Assuming groupIds is an array in the request body
  
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid class ID"], "Bad request"));
    }
    
    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }
  
    // Validate groupIds
    if (!Array.isArray(groupIds) || !groupIds.every((id) => typeof id === "number")) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid group IDs. Must be an array of numbers."],
            "Bad request"
          )
        );
    }
  
    // Perform the assign or remove operation
    const isSuccess = await ClassService.getInstance().assignOrRemoveGroupsToClass(
      classId,
      groupIds
    );
  
    if (isSuccess) {
      return res
        .status(200)
        .json(
          createResponse(
            true,
            null,
            [],
            "Groups assigned or removed successfully from the class"
          )
        );
    } else {
      return res
        .status(500)
        .json(
          createResponse(
            false,
            null,
            ["Failed to assign or remove groups to/from the class"],
            "Server error"
          )
        );
    }
  });

  export const retrieveAssignedGroupsToClassAsync = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
  
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid class ID"], "Bad request")
        );
    }
    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }
    // Fetch the assigned groups for the class
    const groups = await ClassService.getInstance().retrieveAssignedGroupsToClassAsync(classId);
  
    // Respond with the list of groups
    return res
      .status(200)
      .json(
        createResponse(
          true,
          groups,
          [],
          "Successfully retrieved assigned groups for the class"
        )
      );
  });

  export const getAssignedClassGroups = asyncHandler(async (req: Request, res: Response) => {
    // Fetch all mapped classes and their associated groups
  
    const assignedClassGroups = await ClassService.getInstance().getAssignedClassGroups();
   
    return res
      .status(200)
      .json(
        createResponse(
          true,
          assignedClassGroups,
          [],
          "Successfully retrieved all assigned classes and their groups"
        )
      );
  });

  //class section
  export const assignOrRemoveSectionsToClass = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
    const { sectionIds } = req.body; // Assuming sectionIds is an array in the request body
  
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid class ID"], "Bad request"));
    }

    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }

    // Validate sectionIds
    if (!Array.isArray(sectionIds) || !sectionIds.every((id) => typeof id === "number")) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid section IDs. Must be an array of numbers."],
            "Bad request"
          )
        );
    }
  
    // Perform the assign or remove operation
    const isSuccess = await ClassService.getInstance().assignOrRemoveSectionsToClass(
      classId,
      sectionIds
    );
  
    if (isSuccess) {
      return res
        .status(200)
        .json(
          createResponse(
            true,
            null,
            [],
            "Sections assigned or removed successfully from the class"
          )
        );
    } else {
      return res
        .status(500)
        .json(
          createResponse(
            false,
            null,
            ["Failed to assign or remove sections to/from the class"],
            "Server error"
          )
        );
    }
  });

  export const retrieveAssignedSectionsToClassAsync = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
  
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid class ID"], "Bad request")
        );
    }

    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }
  
    // Fetch the assigned sections for the class
    const sections = await ClassService.getInstance().retrieveAssignedSectionsToClassAsync(classId);
  
    // Respond with the list of sections
    return res
      .status(200)
      .json(
        createResponse(
          true,
          sections,
          [],
          "Successfully retrieved assigned sections for the class"
        )
      );
  });

  export const getAssignedClassSections = asyncHandler(async (req: Request, res: Response) => {
    // Fetch all mapped classes and their associated sections
    
    const assignedClassSections = await ClassService.getInstance().getAssignedClassSections();
    
    return res
      .status(200)
      .json(
        createResponse(
          true,
          assignedClassSections,
          [],
          "Successfully retrieved all assigned classes and their sections"
        )
      );
  });

  //class shift
  export const assignOrRemoveShiftsToClass = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
    const { shiftIds } = req.body; // Assuming shiftIds is an array in the request body
    
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(createResponse(false, null, ["Invalid class ID"], "Bad request"));
    }

    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }

    // Validate shiftIds
    if (!Array.isArray(shiftIds) || !shiftIds.every((id) => typeof id === "number")) {
      return res
        .status(400)
        .json(
          createResponse(
            false,
            null,
            ["Invalid shift IDs. Must be an array of numbers."],
            "Bad request"
          )
        );
    }
  
    // Perform the assign or remove operation
    const isSuccess = await ClassService.getInstance().assignOrRemoveShiftsToClass(
      classId,
      shiftIds
    );
  
    if (isSuccess) {
      return res
        .status(200)
        .json(
          createResponse(
            true,
            null,
            [],
            "Shifts assigned or removed successfully from the class"
          )
        );
    } else {
      return res
        .status(500)
        .json(
          createResponse(
            false,
            null,
            ["Failed to assign or remove shifts to/from the class"],
            "Server error"
          )
        );
    }
  });

  export const retrieveAssignedShiftsToClassAsync = asyncHandler(async (req: Request, res: Response) => {
    const classId = parseInt(req.params.classId); // Assuming classId is passed as a route parameter
  
    // Validate classId
    if (isNaN(classId)) {
      return res
        .status(400)
        .json(
          createResponse(false, null, ["Invalid class ID"], "Bad request")
        );
    }

    const result = await ClassService.getInstance().getById(classId);
    if (!result) {
      return res
        .status(404)
        .json(createResponse(false, null, ["Class not found"], "Not Found"));
    }

    // Fetch the assigned shifts for the class
    const shifts = await ClassService.getInstance().retrieveAssignedShiftsToClassAsync(classId);
  
    // Respond with the list of shifts
    return res
      .status(200)
      .json(
        createResponse(
          true,
          shifts,
          [],
          "Successfully retrieved assigned shifts for the class"
        )
      );
  });

  export const getAssignedClassShifts = asyncHandler(async (req: Request, res: Response) => {
    // Fetch all mapped classes and their associated shifts
    
    const assignedClassShifts = await ClassService.getInstance().getAssignedClassShifts();
    return res
      .status(200)
      .json(
        createResponse(
          true,
          assignedClassShifts,
          [],
          "Successfully retrieved all assigned classes and their shifts"
        )
      );
  });

}

export default ClassController;
