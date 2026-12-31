"use client"

import LaunchIcon from "@mui/icons-material/Launch"
import Typography from "@mui/material/Typography"
import HighlightHover from "@/components/ui/HighlightHover"
import colors from "@/utils/colors"

function renderBoldText(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={index}>{part}</span>
    ),
  )
}

function CurrentBadge() {
  return (
    <span
      className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full ml-2 whitespace-nowrap"
      style={{ backgroundColor: colors.secondary, color: colors.textDark }}
    >
      Current
    </span>
  )
}

export default function WorkExperience() {
  const data = [
    {
      key: "alphaus",
      title: "Software Engineer",
      company: "Alphaus Inc.",
      companyUrl: "https://alphaus.cloud",
      date: "Aug 2023 - Present",
      currentRole: {
        key: "qa-platform-engineer",
        title: "QA and Platform Team Engineer",
        date: "Jan 2026 - Present",
        bullets: [
          "Engineered a dynamic pull-request CI/CD pipeline using CircleCI and GitHub Actions to orchestrate builds, Google Cloud Run, and GKE deployments across cross-repository workflows.",
          "Reduced pipeline execution time by **80%** by optimizing VM environment pre-installations to eliminate redundant setup overhead.",
          "Led a team in building an end-to-end testing framework using GCP Pub/Sub to decouple public runners from internal execution servers on GKE.",
        ],
      },
      previousRoles: [
        {
          key: "platform-engineer",
          title: "Platform Team Engineer",
          date: "Oct 2025 - Dec 2025",
          summary:
            "Executed the infrastructure migration from GCP GKE to AWS EKS, translating network topologies, deployment manifests, and VPC configurations.",
        },
        {
          key: "professional-services-engineer",
          title: "Professional Services Team Engineer",
          date: "Oct 2024 - Sep 2025",
          summary:
            "Built three connected web apps serving **3,000+** active users for license issuance, device administration, and fleet telemetry.",
        },
        {
          key: "jr-engineer",
          title: "Junior Software Engineer",
          date: "Aug 2023 - Sep 2024",
          summary:
            "Built the Go backend for a cloud budget management platform and contributed to a multi-cloud pricing API across AWS and Azure.",
        },
      ],
    },
  ]

  return (
    <div>
      <section id="work-experience" className="text-2xl font-bold mb-2">
        Work Experience
      </section>
      {data.map((item) => (
        <div key={item.key}>
          <div className="flex items-baseline justify-between gap-2 flex-wrap">
            <Typography
              variant="h6"
              component="span"
              style={{ color: colors.textLight }}
            >
              {item.title}
            </Typography>
            <span className="text-xs opacity-60 whitespace-nowrap">
              {item.date}
            </span>
          </div>
          <a href={item.companyUrl} target="_blank" rel="noopener noreferrer">
            <HighlightHover>
              {item.company}
              <LaunchIcon className="ml-1" />
            </HighlightHover>
          </a>
          <p className="text-sm opacity-70 mt-0.5">
            A cloud cost management (FinOps) platform.
          </p>
          <div
            className="relative mt-3 pl-4 ml-2"
            style={{ borderLeft: `1px solid ${colors.textLight}33` }}
          >
            <div className="relative pb-4">
              <span
                className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: colors.secondary }}
              />
              <div className="flex items-baseline justify-between gap-2 flex-wrap">
                <span className="text-base font-semibold flex items-center">
                  {item.currentRole.title}
                  <CurrentBadge />
                </span>
                <span className="text-xs opacity-60 whitespace-nowrap">
                  {item.currentRole.date}
                </span>
              </div>
              <ul className="mt-1 list-disc pl-4 space-y-1">
                {item.currentRole.bullets.map((bullet, bulletIndex) => (
                  <li
                    key={bulletIndex}
                    className="text-base"
                    style={{ color: colors.textLight }}
                  >
                    {renderBoldText(bullet)}
                  </li>
                ))}
              </ul>
            </div>
            {item.previousRoles.map((role) => (
              <div key={role.key} className="relative pb-3 last:pb-0">
                <span
                  className="absolute -left-[20px] top-1.5 w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: colors.textLight }}
                />
                <div className="flex items-baseline justify-between gap-2 flex-wrap">
                  <span className="text-base font-semibold opacity-90">
                    {role.title}
                  </span>
                  <span className="text-xs opacity-60 whitespace-nowrap">
                    {role.date}
                  </span>
                </div>
                <p
                  className="text-base mt-0.5"
                  style={{ color: colors.textLight }}
                >
                  {renderBoldText(role.summary)}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-md flex items-center transition-transform hover:scale-103 origin-left"
        style={{ color: colors.secondary }}
        id="open-resume-link"
      >
        View Full Resume
        <LaunchIcon className="ml-1" />
      </a>
    </div>
  )
}
