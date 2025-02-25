
import { getTasksByProject } from "@/api/taskApi";

export const fetchTaskbyUUID = async (uuid) => {
    try {
        const response = await getTaskByUUID(uuid);
        return response.data;
    } catch (error) {
        console.error('Error en fetchTaskbyUUID', error);
        throw error;
    }
}

export const fetchTasksByProject = async (uuid) => {
    try {
        const response = await getTasksByProject(uuid);
        const {data} = response
        return data;
    } catch (error) {
        console.error('Error en fetchTaskByProject', error);
        throw error;
    }
}

