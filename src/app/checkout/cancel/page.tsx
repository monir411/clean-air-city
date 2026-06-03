"use client";

import Link from "next/link";
import styles from "../checkout.module.css";

export default function CheckoutCancelPage() {
  return (
    <div className={styles.checkoutContainer}>
      <div className={styles.checkoutCard}>
        <div className={styles.errorPulseWrapper}>
          <div className={styles.errorPulseRing} />
          <div className={styles.errorIcon}>×</div>
        </div>

        <h1 className={styles.title}>Payment Cancelled</h1>
        <p className={styles.subtitle}>
          The payment checkout process was cancelled. Your daily Clean Air Zone fee has not been settled, and your vehicle is not covered.
        </p>

        <div className={styles.buttonGroup}>
          <Link href="/" className={styles.primaryButton}>
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
