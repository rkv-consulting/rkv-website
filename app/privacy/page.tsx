import type { Metadata } from "next";
import { LegalShell } from "../components/LegalShell";

export const metadata: Metadata = { title: "Privacy policy | RKV Consulting" };

export default function Privacy() {
  return (
    <LegalShell title="Privacy policy" updated="December 6, 2026">
      <p>This policy explains what information RKV Consulting LLC (&ldquo;RKV&rdquo;, &ldquo;we&rdquo;) collects through this website and how we use it.</p>
      <h2>What we collect</h2>
      <p>When you contact us or book a call, we collect the details you give us, such as your name, company, email, phone number, portfolio size and your message. If you request the free guide, we collect your name, email, any company or mobile number you choose to give, and a record of your consent. Like most websites, our hosting provider may also log basic technical data such as your browser type and pages visited.</p>
      <h2>How we use it</h2>
      <p>We use your information to reply to you, schedule calls, and send information you asked for. We do not sell your personal information.</p>
      <h2>Email and text messages</h2>
      <p>If you request the free guide, or otherwise ask us to contact you and agree to hear from us, we may email you and text the mobile number you give us about that request and related follow-up. Message and data rates may apply. Reply STOP to any text to opt out of texts. Use the unsubscribe link in any email to stop emails. This consent is not a condition of buying anything from us. We only text a number you enter yourself.</p>
      <h2>Client data</h2>
      <p>Data our agents handle for clients is governed by each client&apos;s agreement with us. Agents get the narrowest access they need, and every action is logged.</p>
      <h2>Sharing</h2>
      <p>We share information only with service providers that help us run our business (for example email, scheduling and hosting), or when the law requires it.</p>
      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete the personal information we hold about you by emailing us.</p>
    </LegalShell>
  );
}
