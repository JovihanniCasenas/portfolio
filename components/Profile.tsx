import { MdEmail } from "react-icons/md"
import { FaLinkedin, FaGithub } from "react-icons/fa"
import LaunchIcon from "@mui/icons-material/Launch"
import HighlightHover from "@/components/ui/HighlightHover"
import colors from "@/utils/colors"

function Contact() {
  const items = [
    {
      icon: <MdEmail size={24} className="mr-4" />,
      link: "mailto:casenasjovihanni@gmail.com",
    },
    {
      icon: <FaLinkedin size={24} className="mr-4" />,
      link: "https://www.linkedin.com/in/jovihanni-casenas-189438286",
    },
    {
      icon: <FaGithub size={24} />,
      link: "https://github.com/JovihanniCasenas",
    },
  ]

  return (
    <div className="flex flex-row mt-6">
      {items.map((item, index) => (
        <a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
        >
          <HighlightHover>{item.icon}</HighlightHover>
        </a>
      ))}
    </div>
  )
}

export default function Profile() {
  return (
    <div>
      <div className="text-4xl md:text-6xl font-bold">Jovihanni Casenas</div>
      <div className="text-xl md:text-2xl mt-4">
        Platform and Cloud Software Engineer
      </div>
      <div className="text-sm md:text-base mt-1 opacity-70">
        DevOps · Backend · Infrastructure
      </div>
      <div
        className="inline-block text-xs md:text-sm mt-4 px-3 py-1 rounded-full border"
        style={{ borderColor: colors.secondary, color: colors.secondary }}
      >
        Open to: DevOps, Backend, Platform Engineer roles
      </div>
      <div className="text-xs md:text-sm mt-2 opacity-70">
        Authorized to work in the U.S. without sponsorship
      </div>
      <Contact />
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 text-md flex items-center transition-transform hover:scale-103 origin-left"
        style={{ color: colors.secondary }}
      >
        View Full Resume
        <LaunchIcon className="ml-1" />
      </a>
    </div>
  )
}
