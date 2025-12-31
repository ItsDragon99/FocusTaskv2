import axios from "axios";
import { tryCatchUtil } from "@/utils/tryCatchUtil";

export const searchService = tryCatchUtil(async (q) => {
    const response = await axios.get('/api/v1/search', { params: { q } });
    return response.data.data;
}, { showLoading: false, setErrorInStore: false });
