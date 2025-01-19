public async assignOrRemoveGroupsToClass(
    classId: number,
    groupIds: number[]
  ): Promise<boolean>{
    return await this.classRepository.assignOrRemoveGroupsToClass(classId, groupIds);
  }

  public async retrieveAssignedGroupsToClassAsync(classId: number): Promise<Group[]>{
    return await this.classRepository.retrieveAssignedGroupsToClassAsync(classId);
  }
  
  public async getAssignedClassGroups(): Promise<ClassGroupMappedResponseDto[]>{
    return await this.classRepository.getAssignedClassGroups();
  }
