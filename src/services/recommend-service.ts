import axios from "axios";

const getRecommendations = async () => {
    try {
        const response = await axios.get("https://api.jikan.moe/v4/recommendations/anime");
        return response.data.data;
    } catch (error) {
        console.error("Error fetching anime recommendations:", error);
        return [];
    }
}

export { getRecommendations };