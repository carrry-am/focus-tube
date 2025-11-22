"use client";

import YouTube, { YouTubeProps } from "react-youtube";

interface VideoPlayerProps {
  videoId: string;
}

export const VideoPlayer = ({ videoId }: VideoPlayerProps) => {
  const onPlayerReady: YouTubeProps["onReady"] = (event) => {
    // 自動再生などの設定
    // event.target.playVideo();
  };

  const opts: YouTubeProps["opts"] = {
    height: "100%",
    width: "100%",
    playerVars: {
      autoplay: 1,
      rel: 0,
      modestbranding: 1,
    },
  };

  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl shadow-2xl bg-black">
      <YouTube
        videoId={videoId}
        opts={opts}
        onReady={onPlayerReady}
        className="w-full h-full"
        iframeClassName="w-full h-full"
      />
    </div>
  );
};
