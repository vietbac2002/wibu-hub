import axios from "axios";

const getTopAnime = async () => {
  try {
    const response = await axios.get(
      "https://api.jikan.moe/v4/top/anime?limit=6"
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching top anime:", error);
    return [];
  }
};

const getAnimeByQuery = async (query: string) => {
  try {
    const response = await axios.get(
      `https://api.jikan.moe/v4/anime?q=${query}&limit=6`
    );
    return response.data.data;
  } catch (error) {
    console.error("Error fetching anime by query:", error);
    return [];
  }
};

export { getTopAnime, getAnimeByQuery };
