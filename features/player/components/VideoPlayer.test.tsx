import { render, screen } from "@testing-library/react";
import { VideoPlayer } from "./VideoPlayer";
import { describe, it, expect } from "vitest";

describe("VideoPlayer", () => {
  it("renders an iframe with the correct src", () => {
    const videoId = "test-video-id";
    render(<VideoPlayer videoId={videoId} />);

    const iframe = screen.getByTitle("YouTube video player");
    expect(iframe).toBeInTheDocument();
    expect(iframe).toHaveAttribute(
      "src",
      `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`
    );
  });
});
