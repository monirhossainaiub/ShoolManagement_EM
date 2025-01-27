export interface ApiResponse<T> {
    success: boolean;
    data: T | null;
    errors: string[];
    message: string | null;
}

export const createResponse = <T>(
    success: boolean,
    data: T | null = null,
    errors: string[] = [],
    message: string | null = null
): ApiResponse<T> => {
    return { success, data, errors, message };
};
