"use client";

import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { ArbeteImage } from "@/content/arbeten";
import styles from "./Gallery.module.scss";

export function Gallery({ images }: { images: ArbeteImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const strip = useRef<HTMLUListElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [index, setIndex] = useState(0);
  // Bilderna i visaren laddas först när den har öppnats.
  const [opened, setOpened] = useState(false);

  const several = images.length > 1;
  const last = images.length - 1;

  function goTo(next: number, behavior?: ScrollBehavior) {
    if (!strip.current || next < 0 || next > last) return;
    strip.current.scrollTo({ left: next * strip.current.clientWidth, behavior });
    setIndex(next);
  }

  function open(next: number, button: HTMLButtonElement) {
    opener.current = button;
    setOpened(true);
    dialog.current?.showModal();
    goTo(next, "instant");
  }

  // Vid svep räknas bilden om när rullningen har stannat.
  function onScroll() {
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      if (!strip.current?.clientWidth) return;
      setIndex(Math.round(strip.current.scrollLeft / strip.current.clientWidth));
    }, 120);
  }

  function onKeyDown(event: KeyboardEvent) {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    goTo(target);
  }

  return (
    <>
      <ul className={styles.list}>
        {images.map((image, i) => {
          const wide = image.width > image.height;
          const large = wide || i === 0;
          return (
            <li
              key={image.src}
              className={large ? styles.large : undefined}
              style={{ "--ratio": image.width / image.height } as CSSProperties}
            >
              <button
                type="button"
                className={styles.open}
                aria-label={`Visa större: ${image.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => open(i, event.currentTarget)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes={
                    large
                      ? `(min-width: 1100px) ${wide ? 58 : 46}vw, 100vw`
                      : "(min-width: 1100px) 24vw, 50vw"
                  }
                  placeholder={image.blur ? "blur" : "empty"}
                  blurDataURL={image.blur}
                  preload={i === 0}
                  fetchPriority={i === 0 ? "high" : undefined}
                />
                <span className={styles.hint}>Visa större</span>
              </button>
            </li>
          );
        })}
      </ul>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label={several ? "Bildvisare" : "Bild i större format"}
        onKeyDown={several ? onKeyDown : undefined}
        onClose={() => opener.current?.focus()}
      >
        <div className={styles.viewer}>
          <button type="button" className={styles.close} onClick={() => dialog.current?.close()}>
            Stäng
          </button>
          <ul ref={strip} className={styles.strip} tabIndex={-1} onScroll={onScroll}>
            {images.map((image, i) => (
              <li key={image.src} aria-hidden={i !== index}>
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={`min(100vw, ${Math.round((100 * image.width) / image.height)}vh)`}
                  loading={opened && Math.abs(i - index) <= 1 ? "eager" : "lazy"}
                />
              </li>
            ))}
          </ul>
          {several && (
            <div className={styles.controls}>
              <button type="button" aria-disabled={index === 0} onClick={() => goTo(index - 1)}>
                Föregående
              </button>
              <p aria-live="polite">
                Bild {index + 1} av {images.length}
              </p>
              <button type="button" aria-disabled={index === last} onClick={() => goTo(index + 1)}>
                Nästa
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
