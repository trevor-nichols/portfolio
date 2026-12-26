"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { frameAt, makeNoise, SIZE, STEPS } from "@/lib/denoise";
import {
  pictureIds,
  pictures,
  pixelsFor,
  type PictureId,
} from "@/lib/pictures";

const FRAME_MS = 32;

const PictureContext = createContext<{
  current: PictureId;
  show: (id: PictureId) => void;
} | null>(null);

function usePicture() {
  const value = useContext(PictureContext);
  if (!value) throw new Error("Use this inside <PictureProvider>");
  return value;
}

export function PictureProvider({ children }: { children: ReactNode }) {
  const [current, show] = useState<PictureId>("atlas");
  return <PictureContext value={{ current, show }}>{children}</PictureContext>;
}

/** The one picture on the page. Press it to see the next one. */
export function Picture() {
  const { current, show } = usePicture();
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;

    const pixels = pixelsFor(current);
    const noise = makeNoise();
    const image = context.createImageData(SIZE, SIZE);
    const paint = (step: number) => {
      frameAt(step, pixels, noise, image);
      context.putImageData(image, 0, 0);
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      paint(STEPS);
      return;
    }

    let step = 0;
    paint(step);
    const timer = setInterval(() => {
      paint(++step);
      if (step >= STEPS) clearInterval(timer);
    }, FRAME_MS);
    return () => clearInterval(timer);
  }, [current]);

  const next = useCallback(() => {
    const index = pictureIds.indexOf(current);
    show(pictureIds[(index + 1) % pictureIds.length]);
  }, [current, show]);

  return (
    <button
      type="button"
      className="picture"
      onClick={next}
      title="Show another sprite by Atlas"
      aria-label={`${pictures[current].caption} by Atlas. Show another sprite.`}
    >
      <canvas ref={canvas} width={SIZE} height={SIZE} aria-hidden="true" />
    </button>
  );
}

/** A real link whose focus or hover also changes the sprite. */
export function Phrase({
  id,
  href,
  children,
}: {
  id: PictureId;
  href: string;
  children: ReactNode;
}) {
  const { show } = usePicture();
  return (
    <a href={href} onMouseEnter={() => show(id)} onFocus={() => show(id)}>
      {children}
    </a>
  );
}
