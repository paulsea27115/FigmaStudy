import styles from "@/components/styles/header.module.css";
import HeaderAds from "./HeaderAds";
import HeaderInner from "./HeaderInner";

export default function Header() {
  return (
    <header className={styles.header}>
      <HeaderAds />
      <div className={styles.headerMain}>
        <HeaderInner />
      </div>
    </header>
  );
}
