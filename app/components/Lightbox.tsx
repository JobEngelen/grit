"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { usePathname } from "next/navigation";
import { flushSync } from "react-dom";
import { PiArrowLeftLight, PiArrowRightLight, PiXLight } from "react-icons/pi";
import { photos, type PhotoId } from "../photos";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SCROLL_KEYS = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"];

type Item = { id: PhotoId; node: HTMLElement; thumb: string };
type OpenState = { items: Item[]; index: number; path: string };

const LightboxContext = createContext<{
  openFrom: (node: HTMLElement) => void;
} | null>(null);

export function useLightbox() {
  const ctx = useContext(LightboxContext);
  if (!ctx) throw new Error("useLightbox must be used inside LightboxProvider");
  return ctx;
}

/** Every photo on the page, in document order, so previous and next follow the layout. */
function collectItems(): Item[] {
  const nodes = document.querySelectorAll<HTMLElement>("button[data-lightbox]");
  return Array.from(nodes, (node) => ({
    id: node.dataset.lightbox as PhotoId,
    node,
    thumb: node.querySelector("img")?.currentSrc ?? "",
  }));
}

export function LightboxProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<OpenState | null>(null);
  // Going back in the browser while a photo is open closes it.
  const current = state && state.path === pathname ? state : null;

  const value = useMemo(
    () => ({
      openFrom(node: HTMLElement) {
        const items = collectItems();
        const index = items.findIndex((item) => item.node === node);
        if (index >= 0) setState({ items, index, path: pathname });
      },
    }),
    [pathname],
  );

  function close() {
    const node = current?.items[current.index].node;
    // The page is inert until the state has been applied, so apply it before focusing.
    flushSync(() => setState(null));
    node?.focus({ preventScroll: true });
  }

  function step(direction: number) {
    setState((s) =>
      s && {
        ...s,
        index: (s.index + direction + s.items.length) % s.items.length,
      },
    );
  }

  return (
    <LightboxContext value={value}>
      <div className="contents" inert={current !== null}>
        {children}
      </div>
      {current && (
        <Lightbox
          item={current.items[current.index]}
          count={current.items.length}
          index={current.index}
          onStep={step}
          onClose={close}
        />
      )}
    </LightboxContext>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The keyframe that makes the full photo sit exactly over its thumbnail,
 * cropped the same way object-fit: cover crops it.
 */
function thumbFrame(image: HTMLElement, node: HTMLElement): Keyframe | null {
  // Measure the photo at rest, not partway through an earlier animation.
  image.getAnimations().forEach((animation) => animation.cancel());
  const from = node.getBoundingClientRect();
  const to = image.getBoundingClientRect();
  const visible =
    from.width > 0 &&
    from.bottom > 0 &&
    from.right > 0 &&
    from.top < window.innerHeight &&
    from.left < window.innerWidth;
  if (!visible || !to.width || !to.height) return null;

  const scale = Math.max(from.width / to.width, from.height / to.height);
  const x = from.left + from.width / 2 - (to.left + to.width / 2);
  const y = from.top + from.height / 2 - (to.top + to.height / 2);
  const cropX = Math.max(0, (to.width - from.width / scale) / 2);
  const cropY = Math.max(0, (to.height - from.height / scale) / 2);
  return {
    transform: `translate(${x}px, ${y}px) scale(${scale})`,
    clipPath: `inset(${cropY}px ${cropX}px)`,
  };
}

const RESTING: Keyframe = { transform: "none", clipPath: "inset(0px 0px)" };

function Lightbox({
  item,
  count,
  index,
  onStep,
  onClose,
}: {
  item: Item;
  count: number;
  index: number;
  onStep: (direction: number) => void;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const steppedRef = useRef(false);
  const closingRef = useRef(false);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[item.id];

  useLayoutEffect(() => {
    const image = imageRef.current;
    const root = rootRef.current;
    if (!image || !root) return;
    if (!prefersReducedMotion()) {
      if (steppedRef.current) {
        image.animate(
          [
            { opacity: 0, transform: "scale(0.97)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 320, easing: EASE },
        );
      } else {
        const start = thumbFrame(image, item.node);
        if (start) image.animate([start, RESTING], { duration: 520, easing: EASE });
        root
          .querySelector("[data-backdrop]")
          ?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 360, easing: "ease" });
        root.querySelectorAll("[data-fade]").forEach((node) =>
          node.animate(
            [{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }],
            { duration: 560, easing: "ease" },
          ),
        );
      }
    }
    // The photo has left the page while it is open.
    item.node.setAttribute("data-away", "");
    return () => {
      item.node.removeAttribute("data-away");
    };
  }, [item]);

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const root = rootRef.current;
    const stop = (e: Event) => e.preventDefault();
    root?.addEventListener("wheel", stop, { passive: false });
    return () => root?.removeEventListener("wheel", stop);
  }, []);

  function close() {
    if (closingRef.current) return;
    const image = imageRef.current;
    const root = rootRef.current;
    if (!image || !root || prefersReducedMotion()) {
      onClose();
      return;
    }
    closingRef.current = true;
    const end = thumbFrame(image, item.node);
    const options: KeyframeAnimationOptions = {
      duration: 380,
      easing: EASE,
      fill: "forwards",
    };
    const animation = end
      ? image.animate([RESTING, end], options)
      : image.animate([{ opacity: 1 }, { opacity: 0 }], { ...options, duration: 240 });
    root
      .querySelector("[data-backdrop]")
      ?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
    root
      .querySelectorAll("[data-fade]")
      .forEach((node) =>
        node.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 160, fill: "forwards" }),
      );
    animation.finished.then(onClose).catch(() => {});
  }

  function step(direction: number) {
    if (closingRef.current || count < 2) return;
    steppedRef.current = true;
    onStep(direction);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (SCROLL_KEYS.includes(e.key)) e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const buttonClass =
    "absolute inline-flex size-11 cursor-pointer items-center justify-center border border-paper/30 bg-ink/60 text-paper hover:bg-paper hover:text-ink";

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      className="fixed inset-0 z-[70] flex touch-none flex-col items-center justify-center [--pad:16px] sm:[--pad:72px]"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touchRef.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
      }}
      onTouchEnd={(e) => {
        const start = touchRef.current;
        touchRef.current = null;
        if (!start) return;
        const dx = e.changedTouches[0].clientX - start.x;
        const dy = e.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
      }}
    >
      <div data-backdrop className="absolute inset-0 bg-ink/96" onClick={close} />

      {/* The original file at full size. The thumbnail sits behind it while it loads. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={item.id}
        ref={imageRef}
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        draggable={false}
        onClick={close}
        className="relative block h-auto max-w-none cursor-zoom-out bg-cover bg-center select-none"
        style={{
          width: `min(100vw - 2 * var(--pad), (100dvh - 2 * var(--pad) - 4rem) * ${photo.width / photo.height})`,
          backgroundImage: item.thumb ? `url("${item.thumb}")` : undefined,
        }}
      />

      <p
        data-fade
        className="label pointer-events-none relative mt-4 flex h-5 items-center gap-4 text-paper"
      >
        <span>{photo.caption}</span>
        {count > 1 && (
          <span className="text-paper/60">
            {index + 1} / {count}
          </span>
        )}
      </p>

      <button
        ref={closeRef}
        type="button"
        data-fade
        aria-label="Close"
        onClick={close}
        className={`${buttonClass} top-4 right-4`}
      >
        <PiXLight className="size-5" aria-hidden />
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            data-fade
            aria-label="Previous photo"
            onClick={() => step(-1)}
            className={`${buttonClass} bottom-4 left-4 sm:top-[calc(50%-22px)] sm:bottom-auto`}
          >
            <PiArrowLeftLight className="size-5" aria-hidden />
          </button>
          <button
            type="button"
            data-fade
            aria-label="Next photo"
            onClick={() => step(1)}
            className={`${buttonClass} right-4 bottom-4 sm:top-[calc(50%-22px)] sm:bottom-auto`}
          >
            <PiArrowRightLight className="size-5" aria-hidden />
          </button>
        </>
      )}
    </div>
  );
}
