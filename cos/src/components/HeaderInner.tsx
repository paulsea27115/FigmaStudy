import styles from "@/components/styles/header.module.css";
import Link from "next/link";

export default function HeaderInner() {
  return (
    <div className={styles.headerInner}>
      <div className={styles.leftSide}>
        <div className={styles.listImgae}>
          <span className={styles.listStick1}></span>
          <span className={styles.listStick2}></span>
        </div>
        <Link href={"/"}>여성</Link>
        <Link href={"/"}>남성</Link>
      </div>
      <div className={styles.logo}>COS</div>
      <nav className={styles.navBar}>
        <ul>
          <li>1</li>
          <li>2</li>
          <li>3</li>
          <li>4</li>
        </ul>
      </nav>
    </div>
  );
}
