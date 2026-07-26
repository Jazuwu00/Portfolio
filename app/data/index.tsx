import { SlSocialLinkedin } from "react-icons/sl";
import BootstrapIcon from "../components/icons/BootstrapIcon";
import {
  SiReact,
  SiReactquery,
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiBootstrap,
  SiNodedotjs,
  SiMysql,
  SiGit,
  SiGithub,
  SiFigma,
  SiJira,
  SiExpo,
  SiPostman,
  SiVsco,
  SiCanvas,
  SiWhatsapp,
  SiGmail,
  SiDiscord,
} from "react-icons/si";
import { FaJava, FaLinkedin } from "react-icons/fa";
export const SECTION_IDS = ['hero', 'aboutme', 'technologies', 'experience', 'projects', 'education'];

export const DEVELOPMENT_SETUP = [
  {
    id: "os",
    value: "CachyOS Linux",
  },
  {
    id: "desktop",
    value: "KDE Plasma + Wayland",
  },
  {
    id: "cpu",
    value: "AMD Ryzen 5 5600X",
  },
  {
    id: "gpu",
    value: "AMD Radeon RX 6700 XT",
  },
  {
    id: "ram",
    value: "16GB",
  },
  {
    id: "terminal",
    value: "Kitty + Fish Shell",
  },
  {
    id: "editor",
    value: "VS Code",
  },
  {
    id: "workflow",
    value: "Git + GitHub",
  },
];

export const TECHNOLOGIES = [
  {
    category: "code",
    items: [
      { id: "react", label: "React", icon: <SiReact size={30} /> },
      { id: "reactNative", label: "React Native", icon: <SiReactquery size={30} /> },
      { id: "java", label: "Java", icon: <FaJava size={30} /> },

      { id: "expo", label: "Expo", icon: <SiExpo size={30} /> },
      { id: "nextjs", label: "Next.js", icon: <SiNextdotjs size={30} /> },
      { id: "typescript", label: "TypeScript", icon: <SiTypescript size={30} /> },
      { id: "javascript", label: "JavaScript", icon: <SiJavascript size={30} /> },
      { id: "html", label: "HTML5", icon: <SiHtml5 size={30} /> },
      { id: "css", label: "CSS3", icon: <SiCss size={30} /> },
      { id: "tailwind", label: "Tailwind CSS", icon: <SiTailwindcss size={30} /> },
      { id: "bootstrap", label: "Bootstrap", icon: <SiBootstrap size={30} /> },
      { id: "node", label: "Node.js", icon: <SiNodedotjs size={30} /> },
      { id: "mysql", label: "MySQL", icon: <SiMysql size={30} /> },
    ],
  },

  {
    category: "tools",
    items: [
      { id: "git", label: "Git", icon: <SiGit size={30} /> },
      { id: "github", label: "GitHub", icon: <SiGithub size={30} /> },
      { id: "vscode", label: "VS Code", icon: <SiVsco size={30} /> },
      { id: "jira", label: "Jira", icon: <SiJira size={30} /> },
      { id: "postman", label: "Postman", icon: <SiPostman size={30} /> },
    ],
  },

  {
    category: "design",
    items: [
      { id: "figma", label: "Figma", icon: <SiFigma size={30} /> },
      { id: "canva", label: "Canva", icon: <SiCanvas size={30} /> },
    ],
  },


];
export const SOCIALS = [
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/jazmin-saravia-776a30189/",
    icon: <FaLinkedin size={20} />
  },
  {
    id: "discord",
    label: "Discord",
    url: "https://discord.com/users/295748056874483733",
    icon: <SiDiscord size={20} />
  },
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/Jazuwu00",
    icon: <SiGithub size={20} />
  },
  {
    id: "email",
    label: "Email",
    url: "mailto:jazsaraviav@gmail.com",
    icon: <SiGmail size={20} />
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    url: "https://wa.me/5491128461114",
    icon: <SiWhatsapp size={20} />
  },
];
export const PROJECTS = [
  { id: 'fastingApp', tech: [<SiReactquery key={'react'} size={20} />, <SiTypescript key={'typescript'} size={20} />, <SiTailwindcss key={'tailwind'} size={20} />], repo: null, demo: null },
  { id: 'portfolio', tech: [<SiReactquery key={'react'} size={20} />, <SiTypescript key={'typescript'} size={20} />, <SiTailwindcss key={'tailwind'} size={20} />, <SiCss key={'css'} size={20} />], repo: "https://github.com/Jazuwu00/portfolio", demo: "https://portfoliojazs.netlify.app/" },

  { id: 'todoApp', tech: [<SiReactquery key={'react'} size={20} />, <SiTypescript key={'typescript'} size={20} />, <SiCss key={'css'} size={20} />], repo: "https://github.com/Jazuwu00/ToDoApp", demo: null },

  { id: 'ticTacToe', tech: [<SiMysql size={20} key={'mysql'} />, <FaJava key={'java'} size={20} />], repo: "https://github.com/Jazuwu00/TaTeTi---java", demo: null },
  { id: 'checkers', tech: [<SiMysql size={20} key={'mysql'} />, <FaJava key={'java'} size={20} />], repo: "https://github.com/Jazuwu00/Damas", demo: null },
  { id: 'calculator', tech: [<SiHtml5 key={"html"} size={20} />, <SiJavascript size={20} key={'javascript'} />, <SiCss key={'css'} size={20} />], repo: "https://github.com/Jazuwu00/Calculadora-", demo: "https://sprightly-bonbon-1e9808.netlify.app/" },
];

export const EXPERIENCE = [{
  id: 'khemlabs', "reference": "Lucio Moya ",
  "referenceLink": "https://www.google.com/url?sa=t&source=web&rct=j&opi=89978449&url=https://ar.linkedin.com/in/luciomf&ved=2ahUKEwiK_NDk3--VAxWqHbkGHajBOkIQFnoECB4QAQ&usg=AOvVaw3xHFHARbwjyXrmyAXML_UX"
}];

export const EDUCATION = [
  { id: 'udelaCiudad', ongoing: true },
  { id: 'talentoTech', ongoing: true },
  { id: 'utnBa', ongoing: false },
  { id: 'freeCodeCamp', ongoing: false },
  { id: 'ifts16', ongoing: false },
  { id: 'codoACodo', ongoing: false },
  { id: 'baMultiplica', ongoing: false },
];

