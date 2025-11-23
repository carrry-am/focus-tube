import axios from "axios";
import { SearchListResponse, VideoListResponse, SearchOrder } from "../types";

const API_KEY =
  process.env.YOUTUBE_API_KEY || process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
const BASE_URL = "https://www.googleapis.com/youtube/v3";

const youtubeClient = axios.create({
  baseURL: BASE_URL,
  params: {
    key: API_KEY,
  },
});

export const searchVideos = async (
  query: string,
  order: SearchOrder = "relevance"
): Promise<SearchListResponse> => {
  try {
    const response = await youtubeClient.get<SearchListResponse>("/search", {
      params: {
        part: "snippet",
        q: query,
        type: "video",
        order: order,
        maxResults: 24, // グリッド表示に合わせて調整
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error searching videos:", error);
    throw error;
  }
};

export const getVideoDetails = async (
  videoId: string
): Promise<VideoListResponse> => {
  try {
    const response = await youtubeClient.get<VideoListResponse>("/videos", {
      params: {
        part: "snippet,statistics",
        id: videoId,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching video details:", error);
    throw error;
  }
};
