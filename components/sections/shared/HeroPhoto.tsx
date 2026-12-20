import { unsplashUrl } from "@/content/standards";

/* The photo beside an inner page's opening text (PageHero's media). Decorative: the text says what the page is about. */
export function HeroPhoto({ image }: { image: string }) {
  return (
    <img
      src={unsplashUrl(image, 960)}
      srcSet={[640, 960, 1440].map((w) => `${unsplashUrl(image, w)} ${w}w`).join(", ")}
      sizes="(max-width: 900px) 92vw, 45vw"
      width={960}
      height={720}
      alt=""
      fetchPriority="high"
    />
  );
}
