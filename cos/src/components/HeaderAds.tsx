"client";

import styles from "@/components/styles/header.module.css";
import Link from "next/link";

export default function HeaderAds() {
  return (
    <div className={styles.headerAds}>
      <p className={styles.center}>
        <span>
          PRE-FALL 2025 | <Link href={"/"}>여성 신상품 </Link>
          <Link href={"/"}>남성 신상품</Link>
        </span>
        <span>
          신규 가입 시 첫 구매 10% 할인 | <Link href={"/"}>회원가입</Link>
        </span>
      </p>
      <div className={styles.close}>닫기</div>
    </div>
  );
}
