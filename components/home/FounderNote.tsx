import Image from "next/image";
import LiveLink from "@/components/LiveLink";
import VideoSlot from "@/components/home/VideoSlot";
import { FOUNDER } from "@/content/founder";

// Hidden until the founder note is supplied; photo and video render only when set.
export default function FounderNote() {
  const { name, role, note, photo, video } = FOUNDER;
  if (!note) return null;
  return (
    <div className={video ? "hm-fnd" : "hm-fnd hm-fnd-solo"}>
      <div className={photo ? "hm-fnote" : "hm-fnote hm-fnote-solo"}>
        {photo && (
          <Image className="hm-fphoto" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="96px" />
        )}
        <div>
          <h3>Why I built Fidura</h3>
          <p>{note}</p>
          <p className="hm-fwho">
            {`${name}, ${role.toLowerCase()}`}
          </p>
          <LiveLink href="/about" className="hm-flink">
            Read our story
          </LiveLink>
        </div>
      </div>
      {video && (
        <VideoSlot
          src={video.src}
          poster={video.poster}
          captionsSrc={video.captionsSrc}
          transcriptHref={video.transcriptHref}
          title={video.title}
        />
      )}
    </div>
  );
}
