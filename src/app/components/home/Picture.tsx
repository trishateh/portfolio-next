import { Fragment } from "react";
import { getImageProps } from "next/image";

interface Version {
  src: string;
  width: number;
  height: number;
}

interface PictureProps {
  alt: string;
  wide: (theme: Theme) => Version;
  compact: (theme: Theme) => Version;
  // Viewport width, in em, at which the wide version takes over. Has to match
  // the breakpoint in the CSS that lays it out.
  breakpoint?: number;
  // Roughly how much of the viewport the wide version covers.
  wideSizes?: string;
  themed: boolean;
  priority?: boolean;
}

export type Theme = "light" | "dark";

// One <picture> per theme, each switching between compact and wide artwork.
// Both themes are in the HTML so the toggle needs no request logic: lazy images
// inside display:none aren't fetched. (With scripts off browsers ignore lazy,
// and both are.)
// Priority art is preloaded for the system theme, which most people are on.
export default function Picture({
  alt,
  wide,
  compact,
  breakpoint = 64,
  wideSizes = "100vw",
  themed,
  priority = false,
}: PictureProps) {
  const themes: Theme[] = themed ? ["light", "dark"] : ["light"];

  return (
    <>
      {themes.map((theme) => {
        const large = getImageProps({
          ...wide(theme),
          alt,
          sizes: wideSizes,
          quality: 90,
        }).props;
        const { props: small } = getImageProps({
          ...compact(theme),
          alt,
          sizes: "100vw",
          quality: 90,
        });
        return (
          <Fragment key={theme}>
            {priority &&
              [
                { image: large, width: `(min-width: ${breakpoint}em)` },
                { image: small, width: `(max-width: ${breakpoint - 0.01}em)` },
              ].map(({ image, width }) => (
                <link
                  key={width}
                  rel="preload"
                  as="image"
                  imageSrcSet={image.srcSet}
                  imageSizes={image.sizes}
                  media={themed ? `${width} and (prefers-color-scheme: ${theme})` : width}
                  fetchPriority="high"
                />
              ))}
            <picture className={themed ? `only-${theme}` : undefined}>
              <source
                media={`(min-width: ${breakpoint}em)`}
                srcSet={large.srcSet}
                sizes={large.sizes}
                width={large.width}
                height={large.height}
              />
              {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in the spread props */}
              <img {...small} loading="lazy" fetchPriority={priority ? "high" : undefined} />
            </picture>
          </Fragment>
        );
      })}
    </>
  );
}
