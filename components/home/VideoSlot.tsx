/** With a src, captions and a transcript are required. */
type VideoSlotProps =
  | { src?: undefined; poster?: undefined; captionsSrc?: undefined; transcriptHref?: undefined; title: string }
  | { src: string; poster?: string; captionsSrc: string; transcriptHref: string; title: string };

/** Founder video. Never autoplays. Shows a labeled 16:9 placeholder until a video exists. */
export default function VideoSlot({ src, poster, captionsSrc, transcriptHref, title }: VideoSlotProps) {
  if (!src) {
    return (
      <div className="hm-video hm-video-ph">
        <span>Founder video coming (WEB 11.3)</span>
      </div>
    );
  }
  return (
    <div className="hm-video-wrap">
      <video className="hm-video" controls preload="none" poster={poster} title={title} aria-label={title}>
        <source src={src} />
        <track kind="captions" srcLang="en" label="English" src={captionsSrc} default />
      </video>
      <a className="hm-video-transcript" href={transcriptHref}>
        Read the transcript
      </a>
    </div>
  );
}
