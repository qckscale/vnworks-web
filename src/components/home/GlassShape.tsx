import type { ServiceShape } from "@/content/home";
import styles from "./GlassShape.module.scss";

// Glasets form i fyra av jobben på bilderna, ritade rakt framifrån.
// Golvet ligger på y = 240, så att alla fyra kan stå på samma linje.
const shapes: Record<ServiceShape, React.ReactNode> = {
  dusch: (
    <>
      <path className={styles.building} d="M4 145 L150 12 H216" />
      <path className={styles.glass} d="M26 239 V135 L78 88 V239 Z" />
      <path className={styles.glass} d="M83 239 V83 L148 24 H200 V239 Z" />
      <path className={styles.shine} d="M120 118 L160 78 M120 140 L176 84" />
      <path className={styles.fitting} d="M190 56h14v14h-14z M190 196h14v14h-14z" />
      <circle className={styles.fitting} cx="96" cy="154" r="5" />
    </>
  ),
  glasvagg: (
    <>
      <path className={styles.building} d="M104 34 L216 158" />
      <path className={styles.glass} d="M14 239 V22 H98 V52 L204 170 V239 Z" />
      <path
        className={styles.frame}
        d="M14 237 V22 H98 V52 L204 170 V237 Z M36 22 V237 M98 52 V237"
      />
      <path className={styles.shine} d="M50 100 L82 68 M50 122 L82 90 M120 176 L146 150" />
      <path className={styles.fitting} d="M84 138h7v26h-7z" />
    </>
  ),
  spegel: (
    <>
      <path className={styles.building} d="M4 214 H216" />
      <path className={styles.glass} d="M36 196 V68 Q110 6 184 68 V196 Z" />
      <path className={styles.shine} d="M66 132 L122 76 M66 156 L140 82" />
    </>
  ),
  bastu: (
    <>
      <path
        className={styles.stone}
        d="M0 239 V180 C20 170 36 180 54 180 C74 182 84 196 100 204 C114 212 122 224 126 239 Z"
      />
      <path
        className={styles.glass}
        d="M28 22 H130 V239 C126 224 118 212 104 202 C88 194 78 178 56 176 C46 176 38 174 28 173 Z"
      />
      <path className={styles.glass} d="M135 22 H204 V239 H135 Z" />
      <path className={styles.shine} d="M54 112 L98 68 M54 136 L112 78" />
      <path className={styles.fitting} d="M122 52h21v12h-21z M122 196h21v12h-21z" />
    </>
  ),
};

export function GlassShape({ shape }: { shape: ServiceShape }) {
  return (
    <svg className={styles.svg} viewBox="0 0 220 240" aria-hidden="true" focusable="false">
      {shapes[shape]}
    </svg>
  );
}
