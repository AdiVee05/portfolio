import {
  SiPython, SiCplusplus, SiPostgresql, SiRust, SiPandas, SiNumpy, SiSqlalchemy, SiFastapi,
  SiGit, SiGnu, SiLinux, SiGooglecloud, SiGithubcopilot, SiClaude, SiGnubash, SiStreamlit,
} from 'react-icons/si'
import { VscAzure, VscTerminalPowershell, VscDatabase } from 'react-icons/vsc'
import { FaAws, FaNetworkWired, FaFileExcel } from 'react-icons/fa'

// Icon + brand color for each skill name. Names are matched without "(basic)".
const ICONS = {
  Python: [SiPython, '#3776ab'],
  'C++': [SiCplusplus, '#00599c'],
  SQL: [VscDatabase, '#22502e'],
  PostgreSQL: [SiPostgresql, '#4169e1'],
  PowerShell: [VscTerminalPowershell, '#2671be'],
  Bash: [SiGnubash, '#2d2d2d'],
  Rust: [SiRust, '#b7410e'],
  pandas: [SiPandas, '#150458'],
  NumPy: [SiNumpy, '#013243'],
  SQLAlchemy: [SiSqlalchemy, '#d71f00'],
  FastAPI: [SiFastapi, '#009688'],
  Excel: [FaFileExcel, '#217346'],
  Git: [SiGit, '#f05032'],
  GDB: [SiGnu, '#a42e2b'],
  Linux: [SiLinux, '#1c1c1c'],
  Networking: [FaNetworkWired, '#5d6b5f'],
  'Azure Automation': [VscAzure, '#0078d4'],
  'Azure WebJobs': [VscAzure, '#0078d4'],
  'Azure SQL': [VscAzure, '#0078d4'],
  'Azure Blob Storage': [VscAzure, '#0078d4'],
  'Google Cloud': [SiGooglecloud, '#4285f4'],
  AWS: [FaAws, '#ff9900'],
  'GitHub Copilot': [SiGithubcopilot, '#1c1c1c'],
  Claude: [SiClaude, '#d97757'],
  Streamlit: [SiStreamlit, '#ff4b4b'],
  Azure: [VscAzure, '#0078d4'],
  'Azure App Service': [VscAzure, '#0078d4'],
  'Azure SQL Database': [VscAzure, '#0078d4'],
}

export function cleanSkill(name) {
  return name.replace(/\s*\(basic\)/i, '')
}

// mono: use the surrounding text color instead of the brand color
export default function SkillIcon({ name, className = '', mono = false }) {
  const entry = ICONS[cleanSkill(name)]
  if (!entry) return null
  const [Icon, color] = entry
  return <Icon className={className} style={mono ? undefined : { color }} aria-hidden />
}
