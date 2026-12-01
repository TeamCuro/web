// Founder note, photo and video come from Billy. Keep them out of code until supplied (WEB 11.1, 11.3).
// The Home founder block stays hidden until `note` is set; photo and video render only when set.
export interface FounderPhoto {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface FounderVideo {
  src: string;
  poster: string;
  captionsSrc: string;
  transcriptHref: string;
  title: string;
}

export interface Founder {
  name: string;
  role: string;
  note: string | null;
  photo: FounderPhoto | null;
  video: FounderVideo | null;
}

export const FOUNDER: Founder = {
  name: "Billy Rowan",
  role: "Founder",
  note: null,
  photo: null,
  video: null,
};
