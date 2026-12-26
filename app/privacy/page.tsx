import type { Metadata } from "next";
import { LegalShell } from "../components/LegalShell";

export const metadata: Metadata = { title: "Privacy policy | RKV Consulting" };

export default function Privacy() {
  return (
    <LegalShell title="Privacy policy" updated="December 26, 2026">
      <p>This policy explains what information RKV Consulting LLC (&ldquo;RKV&rdquo;, &ldquo;we&rdquo;) collects through this website and how we use it.</p>
      <h2>What we collect</h2>
      <p>When you contact us or book a call, we collect the details you give us, such as your name, company, email, phone number and your message. Before you book a call, we ask what you do, what your company does and roughly what it spends on ads each month. Those answers go into the booking notes. Like most websites, our hosting provider may also log basic technical data such as your browser type and pages visited.</p>
      <p>When you send us a product through the form at /angles, we receive your company or product name, what the videos should focus on, your product link, your email and the series you chose. If one of our video links brought you here, that link may name the platform, campaign and video, and we receive those labels too. Your browser keeps the labels until you close the tab.</p>
      <h2>How we use it</h2>
      <p>We use your information to reply to you, schedule calls, and send information you asked for. We do not sell your personal information.</p>
      <h2>Client data</h2>
      <p>Information a client gives us for a campaign is covered by that client&apos;s agreement with us.</p>
      <h2>Sharing</h2>
      <p>We share information only with service providers that help us run our business (for example email, scheduling with Cal.com, hosting and our list of leads), or when the law requires it.</p>
      <h2>Your choices</h2>
      <p>You can ask us to see, correct or delete the personal information we hold about you by emailing us.</p>
    </LegalShell>
  );
}
