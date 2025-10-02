import axios from "axios"

const getRandomAnime = async () => {
    try {
        const response = await axios.get("https://api.jikan.moe/v4/random/anime");
        return response.data.data;
    } catch (error) {
        console.error("Error fetching random anime:", error);
        return {};
    }
}

export { getRandomAnime };