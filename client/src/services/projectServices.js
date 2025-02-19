import { getMembersByProject } from "../api/projectApi";

export const fetchMembersByProject = async () => {
    try {
        const response = await getMembersByProject();
        if (!response.data.length)
            return [];
        return response.data;
    } catch (error) {
        console.error('Error in fetchMembersByProject', error);
        throw error;
    }
}; 