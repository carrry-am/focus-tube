import { searchVideos } from "../api/youtube";
import { VideoCard } from "./VideoCard";
import { SearchOrder } from "../types";

interface SearchResultsProps {
  query: string;
  order?: SearchOrder;
}

export const SearchResults = async ({ query, order }: SearchResultsProps) => {
  // queryがない場合は何も表示しないか、メッセージを表示
  if (!query) {
    return null;
  }

  let data;
  try {
    data = await searchVideos(query, order);
  } catch {
    return (
      <div className="text-center py-12 text-red-500">
        <p>Failed to load videos. Please try again later.</p>
      </div>
    );
  }

  if (!data.items || data.items.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">
          No videos found for &quot;{query}&quot;
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {data.items.map((item) => (
        <VideoCard key={item.id.videoId} id={item.id} snippet={item.snippet} />
      ))}
    </div>
  );
};
