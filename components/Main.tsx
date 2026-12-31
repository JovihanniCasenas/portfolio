import WorkExperience from "@/components/WorkExperience"
import Projects from "@/components/Projects"
import TechStack from "@/components/TechStack"
import Education from "@/components/Education"
import colors from "@/utils/colors"

function Highlights() {
  const stats = [
    { value: "80%", label: "Faster CI/CD pipelines" },
    { value: "3,000+", label: "Active users served" },
    { value: "GKE to EKS", label: "Multi-cloud migration led" },
  ]

  return (
    <div className="flex flex-row flex-wrap justify-between mt-6">
      {stats.map((stat, index) => (
        <div key={index}>
          <div
            className="text-3xl font-bold"
            style={{ color: colors.secondary }}
          >
            {stat.value}
          </div>
          <div className="text-sm">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

export default function Main() {
  return (
    <div className="flex flex-col gap-12">
      <div>
        <section id="about">
          Hi, I'm Jovihanni, a Platform and Cloud Software Engineer with over 3
          years of experience building internal developer platforms,
          multi-cloud Kubernetes infrastructure across GKE and EKS, CI/CD
          automation, and FinOps cost-management systems in Go and TypeScript.
          Google Cloud Certified Associate Cloud Engineer and FinOps Certified
          Practitioner, focused on reducing deployment overhead, migrating
          cloud workloads, and optimizing cloud unit economics.
        </section>
        <Highlights />
      </div>
      <TechStack />
      <WorkExperience />
      <Education />
      <Projects />
    </div>
  )
}
