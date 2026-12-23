import type { Metadata } from "next";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How CinemaCast handles information on this website and in the CinemaCast desktop application.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <LegalSection heading="Overview">
        <p>
          This Privacy Policy explains what information is involved when you visit the
          CinemaCast website and when you use the CinemaCast desktop application. CinemaCast is
          a private local streaming product for cinemas. The application is designed to run on
          the cinema&apos;s own computer and local network.
        </p>
      </LegalSection>

      <LegalSection heading="This website">
        <p>
          This website does not ask you to create an account and does not include analytics,
          advertising or tracking scripts. It does not set marketing cookies.
        </p>
        <p>
          Like most websites, the hosting infrastructure may process basic technical data, such
          as your IP address, browser type and the pages you request, to deliver the site and
          keep it secure.
        </p>
      </LegalSection>

      <LegalSection heading="Downloading the installer">
        <p>
          The CinemaCast installer is hosted on GitHub Releases. When you download the installer,
          GitHub processes technical data such as your IP address and download request under
          GitHub&apos;s own privacy policy. CinemaCast does not receive a personal download
          history from GitHub.
        </p>
      </LegalSection>

      <LegalSection heading="CinemaCast desktop application">
        <p>
          CinemaCast is designed to operate locally in your cinema. It processes the movie files
          you choose, your hall configuration, network details and active viewing sessions on
          your cinema computer so it can stream content on your local network.
        </p>
        <p>
          CinemaCast does not require a CinemaCast account and does not send your movie files or
          session data to CinemaCast servers.
        </p>
      </LegalSection>

      <LegalSection heading="Data about guests">
        <p>
          When guests connect, the application processes limited technical data needed to run a
          session, such as a device connection on the local network, session status and stream
          health. As the cinema operator, you are responsible for how you handle data about
          your guests, including any notice you give them and how long you keep records.
        </p>
      </LegalSection>

      <LegalSection heading="Your responsibilities">
        <p>
          You must stream only movies you have the right to show and stream to your customers&apos;
          personal devices. You must also follow the laws that apply where your cinema operates.
        </p>
      </LegalSection>

      <LegalSection heading="Changes and contact">
        <p>
          This policy may be updated when the website or the application changes. The date at
          the top shows the latest version. For privacy questions, use the contact details
          published by the cinema or the CinemaCast distributor that supplied your licence.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
