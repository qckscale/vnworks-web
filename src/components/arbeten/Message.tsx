import styles from "./Message.module.scss";

type Props = { title: string; text: string; children: React.ReactNode };

/** Sida för när ett arbete saknas eller inte går att hämta. */
export function Message({ title, text, children }: Props) {
  return (
    <main id="innehall" className={styles.page}>
      <h1>{title}</h1>
      <p>{text}</p>
      {children}
    </main>
  );
}
