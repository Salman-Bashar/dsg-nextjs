import { ICustomVideoPlayer } from './interface';

export function CustomVideoPlayer({
  videoUrl,
  autoPlay,
  height,
  posterImageUrl,
  width,
}: ICustomVideoPlayer) {
  return (
    <div
      style={{
        height: height,
        width: width,
        backgroundImage: `url("${videoUrl}")`,
      }}
    >
      <video
        poster={posterImageUrl}
        autoPlay={autoPlay}
        loop={autoPlay}
        muted={autoPlay}
        playsInline
        className="pointer-events-none h-full w-full object-cover"
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  );
}
