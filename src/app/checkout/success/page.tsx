"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import styles from "../checkout.module.css";

function SuccessContent() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [transaction, setTransaction] = useState<any>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("No session ID found in parameters.");
      setLoading(false);
      return;
    }

    async function verifyPayment() {
      try {
        const res = await fetch(`/api/checkout/verify?session_id=${sessionId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setTransaction(data.transaction);
          } else {
            setError(data.error || "Payment verification failed.");
          }
        } else {
          const data = await res.json();
          setError(data.error || "Failed to communicate with verification API.");
        }
      } catch (err) {
        setError("Network error verifying transaction.");
      } finally {
        setLoading(false);
      }
    }

    verifyPayment();
  }, [sessionId]);

  if (loading) {
    return (
      <div className={styles.checkoutCard}>
        <div className={styles.loadingPulse} />
        <h1 className={styles.title}>Verifying Payment</h1>
        <p className={styles.subtitle}>
          Securing settlement with the local Clean Air Zone registry. This should take just a moment...
        </p>
      </div>
    );
  }

  if (error || !transaction) {
    return (
      <div className={styles.checkoutCard}>
        <div className={styles.errorPulseWrapper}>
          <div className={styles.errorPulseRing} />
          <div className={styles.errorIcon}>×</div>
        </div>
        <h1 className={styles.title}>Verification Failed</h1>
        <p className={styles.subtitle}>
          {error || "We encountered an issue confirming your payment session status."}
        </p>
        <div className={styles.buttonGroup}>
          <Link href="/" className={styles.primaryButton}>
            Return to Homepage
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.checkoutCard}>
      <div className={styles.successPulseWrapper}>
        <div className={styles.successPulseRing} />
        <div className={styles.successIcon}>✓</div>
      </div>

      <h1 className={styles.title}>Payment Successful!</h1>
      <p className={styles.subtitle}>
        Your Clean Air Zone fee has been successfully settled. A confirmation receipt has been sent to <strong>{transaction.email}</strong>.
      </p>

      <div className={styles.receiptCard}>
        <div className={styles.receiptRow}>
          <span>Registration Plate</span>
          <strong className={styles.plateBadge}>{transaction.registration_number}</strong>
        </div>
        <div className={styles.receiptRow}>
          <span>Vehicle Make</span>
          <strong>{transaction.vehicle_make || "Manual Check"}</strong>
        </div>
        <div className={styles.receiptRow}>
          <span>Charging Area</span>
          <strong>{transaction.zone_name || "Clean Air Zone"}</strong>
        </div>
        <div className={styles.receiptRow}>
          <span>Travel Dates</span>
          <div className={styles.dateList}>
            {transaction.dates?.map((d: string) => (
              <span key={d} className={styles.dateBadge}>{d}</span>
            ))}
          </div>
        </div>
        <div className={styles.receiptRow}>
          <span>Total Settle Price</span>
          <strong className={styles.greenText}>£{Number(transaction.grand_total).toFixed(2)}</strong>
        </div>
        <div className={styles.receiptRow}>
          <span>Transaction ID</span>
          <strong style={{ fontFamily: "monospace", fontSize: "12px" }}>{transaction.id}</strong>
        </div>
      </div>

      <div className={styles.buttonGroup}>
        <button onClick={() => window.print()} className={styles.primaryButton}>
          Print Receipt
        </button>
        <Link href="/" className={styles.secondaryButton}>
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <div className={styles.checkoutContainer}>
      <Suspense fallback={
        <div className={styles.checkoutCard}>
          <div className={styles.loadingPulse} />
          <h1 className={styles.title}>Loading</h1>
          <p className={styles.subtitle}>Preparing layout...</p>
        </div>
      }>
        <SuccessContent />
      </Suspense>
    </div>
  );
}
