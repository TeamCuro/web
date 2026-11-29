import Image from "next/image";
import LiveLink from "@/components/LiveLink";
import VideoSlot from "@/components/home/VideoSlot";
import { FOUNDER } from "@/content/founder";

export default function FounderNote() {
  const { name, role, note, photo, video } = FOUNDER;
  return (
    <div className="hm-fnd">
      <div className="hm-fnote">
        {photo ? (
          <Image className="hm-fphoto" src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} sizes="96px" />
        ) : (
          <span className="hm-fphoto hm-fphoto-ph" aria-hidden="true">
            <span>Photo coming</span>
            <span>(WEB 11.1)</span>
          </span>
        )}
        <div>
          <h3>Why I built Fidura</h3>
          <p className={note ? undefined : "hm-ph-text"}>
            {note ?? "[Founder note from Billy: 3 to 5 sentences. Copy coming from Billy.]"}
          </p>
          <p className="hm-fwho">
            {`${name}, ${role.toLowerCase()}`}
          </p>
          <LiveLink href="/about" className="hm-flink">
            Read our story
          </LiveLink>
        </div>
      </div>
      {video ? (
        <VideoSlot
          src={video.src}
          poster={video.poster}
          captionsSrc={video.captionsSrc}
          transcriptHref={video.transcriptHref}
          title={video.title}
        />
      ) : (
        <VideoSlot title="Founder video" />
      )}
    </div>
  );
}
