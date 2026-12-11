import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "References | Driving Through 2026" };

export default function ReferencesPage() {
  return (
    <main className="references-page">
      <p className="eyebrow">Driving Through 2026</p>
      <h1>References</h1>
      <p><strong>Reflection:</strong> MH-TBCY class discussions informed the author’s personal reflections.</p>
      <p>
        <strong>Design inspiration:</strong>{" "}
        <a href="https://pudding.cool/2022/12/emotion-wheel/">“How are you doing?”</a>
        {" "}by Abby VanMuijen with Michelle Pera-McGhee, published by The Pudding.
      </p>
      <Link href="/" prefetch={false}>Back to the journey</Link>
    </main>
  );
}
