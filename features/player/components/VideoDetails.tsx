"use client";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { VideoItem } from "@/features/search/types";
import { formatDistanceToNow } from "date-fns";
import { ja } from "date-fns/locale";

interface VideoDetailsProps {
  video: VideoItem;
}

export const VideoDetails = ({ video }: VideoDetailsProps) => {
  const [isOpen, setIsOpen] = useState(false);

  // 数字のフォーマット（例: 10000 -> 1万）はIntl.NumberFormatを使うと良いが、
  // ここではシンプルにそのまま表示するか、toLocaleStringを使う。
  const formatCount = (count: string) => {
    return parseInt(count).toLocaleString();
  };

  return (
    <div className="space-y-4 mt-6 max-w-4xl mx-auto">
      <h1 className="text-xl md:text-2xl font-bold leading-tight">
        {video.snippet.title}
      </h1>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
            {video.snippet.channelTitle.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-base">
              {video.snippet.channelTitle}
            </p>
            {/* チャンネル登録者数はAPIレスポンスに含まれていないので省略 */}
          </div>
        </div>
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>{formatCount(video.statistics.viewCount)} 回視聴</span>
          <span>
            {formatDistanceToNow(new Date(video.snippet.publishedAt), {
              addSuffix: true,
              locale: ja,
            })}
          </span>
        </div>
      </div>

      <Collapsible
        open={isOpen}
        onOpenChange={setIsOpen}
        className="w-full border rounded-xl p-4 bg-card/30 hover:bg-card/50 transition-colors"
      >
        <div
          className="flex items-center justify-between cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="font-semibold text-sm">概要</span>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="w-9 p-0">
              {isOpen ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
              <span className="sr-only">Toggle</span>
            </Button>
          </CollapsibleTrigger>
        </div>
        <CollapsibleContent className="mt-3 text-sm whitespace-pre-wrap text-muted-foreground leading-relaxed">
          {video.snippet.description}
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
};
