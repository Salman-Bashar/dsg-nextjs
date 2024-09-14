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
        backgroundImage: `url("${videoUrl}")`,
      }}
      className="width-full aspect-video"
    >
      <video
        poster={posterImageUrl}
        autoPlay={autoPlay}
        loop={autoPlay}
        muted={true}
        className="pointer-events-none h-full w-full object-contain"
        height={height}
        width={width}
        controls={false}
      >
        <source src={videoUrl} type="video/mp4" />
      </video>
    </div>
  );
}
