
import { getTaskByUUID } from "@/api/taskApi";

export const fetchTaskbyUUID = async (uuid) => {
    try {
        const response = await getTaskByUUID(uuid);
        return response.data;
    } catch (error) {
        console.error('Error en fetchTaskbyUUID', error);
        throw error;
    }
}

export const fetchTaskByProject = async (uuid) => {
    try {
        const response = await getTaskByProject(uuid);
        return response.data;
    } catch (error) {
        console.error('Error en fetchTaskByProject', error);
        throw error;
    }
}

