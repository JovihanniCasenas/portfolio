import Script from "next/script"
import colors from "@/utils/colors"

function BadgeCard({
  badgeId,
}: {
  badgeId: string
}) {
  return (
    <div
      className="flex items-center justify-center rounded-lg p-3"
      style={{
        backgroundColor: colors.surface,
        width: 160,
        height: 286,
      }}
    >
      <div
        data-iframe-width="100"
        data-iframe-height="250"
        data-share-badge-id={badgeId}
        data-share-badge-host="https://www.credly.com"
      />
    </div>
  )
}

export default function Education() {
  return (
    <div>
      <section id="education" className="text-2xl font-bold mb-2">
        Education and Certifications
      </section>
      <p className="text-lg">Bachelor of Science in Computer Engineering</p>
      <p className="text-base">Magna Cum Laude</p>
      <p className="text-base">Bohol Island State University</p>
      <p className="text-base">2019-2023</p>
      <div className="mb-4" />
      <div className="flex flex-row flex-wrap gap-4">
        <BadgeCard badgeId="cf6e756b-ec75-4b01-8ecd-dde98386c580" />
        <BadgeCard badgeId="55f5ea3d-ccd9-4a96-858c-2f8feb5b1d93" />
      </div>
      <Script
        src="https://cdn.credly.com/assets/utilities/embed.js"
        strategy="afterInteractive"
      />
    </div>
  )
}
