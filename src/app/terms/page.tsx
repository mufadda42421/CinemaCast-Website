import type { Metadata } from "next";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the CinemaCast website and desktop application.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Use">
      <LegalSection heading="Acceptance">
        <p>
          These Terms of Use apply to the CinemaCast website and the CinemaCast desktop
          application. By using the website or installing the application, you agree to these
          terms. If you do not agree, do not use the website or the application.
        </p>
      </LegalSection>

      <LegalSection heading="Licence and proprietary software">
        <p>
          CinemaCast is proprietary, closed-source software. It is licensed, not sold. Your
          right to install and use the application is limited to the licence you receive from
          CinemaCast or its authorized distributor. You may not copy, modify, reverse engineer,
          redistribute or resell the application except where the law expressly allows it.
        </p>
      </LegalSection>

      <LegalSection heading="Permitted use">
        <p>
          CinemaCast is intended for use by cinemas and similar venues to stream authorized
          movies over a local network to guests&apos; personal devices. You must:
        </p>
        <ul className="list-disc space-y-1.5 pl-5 marker:text-accent/70">
          <li>Hold the appropriate rights, licences and permissions for every movie you stream.</li>
          <li>Follow the laws and content licences that apply in your country and venue.</li>
          <li>Use the application only on networks and devices you are authorized to manage.</li>
        </ul>
      </LegalSection>

      <LegalSection heading="No guarantee of protection">
        <p>
          CinemaCast provides access controls such as local network restrictions, temporary QR
          credentials and session limits. These controls reduce unauthorized access, but they
          cannot prevent external screen recording. CinemaCast does not claim that piracy is
          impossible, and no software can guarantee that content will not be captured.
        </p>
      </LegalSection>

      <LegalSection heading="Website content and illustrations">
        <p>
          Product visuals on this website are custom illustrative mockups. Actual application
          screens, layouts and features may differ. We work to keep the information accurate,
          but we do not promise that every detail is complete or current.
        </p>
      </LegalSection>

      <LegalSection heading="Third-party services">
        <p>
          The installer is downloaded from GitHub Releases. Your use of GitHub is subject to
          GitHub&apos;s own terms and policies. CinemaCast is not responsible for third-party
          services.
        </p>
      </LegalSection>

      <LegalSection heading="Limitation of liability">
        <p>
          The website and application are provided on an &quot;as is&quot; basis to the extent
          permitted by law. CinemaCast is not liable for indirect or consequential loss,
          including loss of revenue or content, that results from use of the website or the
          application. Nothing in these terms limits liability that cannot be limited by law.
        </p>
      </LegalSection>

      <LegalSection heading="Changes">
        <p>
          These terms may be updated from time to time. The date at the top shows the latest
          version. Continued use after a change means you accept the updated terms.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
