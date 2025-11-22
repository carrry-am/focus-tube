import Link from "next/link";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Snippet, VideoId } from "../types";
import { formatDistanceToNow } from "date-fns";
import { ja } from "date-fns/locale";

interface VideoCardProps {
  id: VideoId | string;
  snippet: Snippet;
}

export const VideoCard = ({ id, snippet }: VideoCardProps) => {
  const videoId = typeof id === "string" ? id : id.videoId;

  return (
    <Link href={`/watch/${videoId}`} className="block h-full">
      <Card className="h-full overflow-hidden hover:shadow-lg transition-shadow duration-200 cursor-pointer border-0 shadow-sm bg-card/50 hover:bg-card">
        <div className="aspect-video relative w-full overflow-hidden rounded-t-lg">
          <img
            src={snippet.thumbnails.medium.url}
            alt={snippet.title}
            className="object-cover w-full h-full hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </div>
        <CardContent className="p-3">
          <h3
            className="font-semibold line-clamp-2 text-sm mb-1 leading-tight"
            title={snippet.title}
          >
            {snippet.title}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-1">
            {snippet.channelTitle}
          </p>
        </CardContent>
        <CardFooter className="p-3 pt-0 text-xs text-muted-foreground">
          {formatDistanceToNow(new Date(snippet.publishedAt), {
            addSuffix: true,
            locale: ja,
          })}
        </CardFooter>
      </Card>
    </Link>
  );
};
