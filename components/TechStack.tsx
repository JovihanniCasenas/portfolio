import { Grid } from "@mui/material"
import {
  Go,
  TypeScript,
  JavaScript,
  PostgreSQL,
  GraphQL,
  VueJs,
  React,
  NextJs,
  NestJS,
  AWS,
  GoogleCloud,
  Kubernetes,
  Docker,
  Redis,
  CircleCI,
  GitHubLight,
  Slack,
  Auth0,
} from "developer-icons"

export default function TechStack() {
  const techTypes = [
    {
      title: "Cloud and Orchestration",
      techs: [
        { name: "GCP", icon: <GoogleCloud className="max-w-[50px]" /> },
        { name: "AWS", icon: <AWS className="max-w-[50px]" /> },
        {
          name: "Kubernetes (GKE, EKS)",
          icon: <Kubernetes className="max-w-[50px]" />,
        },
        { name: "Docker", icon: <Docker className="max-w-[50px]" /> },
        { name: "Redis", icon: <Redis className="max-w-[50px]" /> },
      ],
    },
    {
      title: "CI/CD and Automation",
      techs: [
        { name: "CircleCI", icon: <CircleCI className="max-w-[50px]" /> },
        {
          name: "GitHub Actions",
          icon: <GitHubLight className="max-w-[50px]" />,
        },
      ],
    },
    {
      title: "Languages and Data",
      techs: [
        { name: "Go", icon: <Go className="max-w-[50px]" /> },
        { name: "TypeScript", icon: <TypeScript className="max-w-[50px]" /> },
        {
          name: "JavaScript",
          icon: <JavaScript className="max-w-[50px]" />,
        },
        { name: "GraphQL", icon: <GraphQL className="max-w-[50px]" /> },
        { name: "PostgreSQL", icon: <PostgreSQL className="max-w-[50px]" /> },
      ],
    },
    {
      title: "Web and Integration",
      techs: [
        { name: "Next.js", icon: <NextJs className="max-w-[50px]" /> },
        { name: "NestJS", icon: <NestJS className="max-w-[50px]" /> },
        { name: "React", icon: <React className="max-w-[50px]" /> },
        { name: "Vue.js", icon: <VueJs className="max-w-[50px]" /> },
        { name: "Auth0", icon: <Auth0 className="max-w-[50px]" /> },
        { name: "Slack API", icon: <Slack className="max-w-[50px]" /> },
      ],
    },
  ]
  return (
    <div>
      <section id="tech-stack" className="text-2xl font-bold mb-2">
        Technology Stack
      </section>
      {techTypes.map((type, index) => (
        <div key={index}>
          <p className="text-md my-2">{type.title}</p>
          <Grid container spacing={2}>
            {type.techs.map((tech, techIndex) => (
              <Grid key={techIndex}>
                <div className="flex flex-col items-center gap-1 w-[64px]">
                  {tech.icon}
                  <span className="text-xs text-center opacity-80">
                    {tech.name}
                  </span>
                </div>
              </Grid>
            ))}
          </Grid>
        </div>
      ))}
    </div>
  )
}
