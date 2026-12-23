import type { Metadata } from "next";
import { LegalSection, LegalShell } from "@/components/LegalShell";

export const metadata: Metadata = {
  title: "Copyright Notice",
  description: "Copyright and ownership notice for CinemaCast and its website and application.",
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return (
    <LegalShell title="Copyright Notice">
      <LegalSection heading="Ownership">
        <p>© 2026 CinemaCast. All rights reserved.</p>
        <p>
          CinemaCast is proprietary software. The CinemaCast name, logo, application, website
          design, written content, illustrations and visual assets are owned by CinemaCast or
          its licensors and are protected by copyright and other intellectual property laws.
        </p>
      </LegalSection>

      <LegalSection heading="Restrictions">
        <p>
          No part of the CinemaCast application, website or visual assets may be copied,
          modified, distributed, published or used to create a similar product without written
          permission from CinemaCast, except where the law expressly allows it.
        </p>
      </LegalSection>

      <LegalSection heading="Movie content">
        <p>
          CinemaCast does not provide, host or supply movies. Movies shown in illustrations on
          this website are fictional examples. Any movie you stream through CinemaCast remains
          the property of its respective rights holders. You must hold the appropriate rights
          and licences to stream a movie to your customers.
        </p>
      </LegalSection>

      <LegalSection heading="Reporting concerns">
        <p>
          If you believe content on this website infringes your copyright, contact the CinemaCast
          distributor that supplied your licence or the contact published on this website with
          the details, so the matter can be reviewed.
        </p>
      </LegalSection>
    </LegalShell>
  );
}
