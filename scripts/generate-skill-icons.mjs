import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

// Brand marks are used where available; concepts use colored technical symbols.
const sources = {
  'LangGraph': 'thesvg-color:langgraph',
  'LangChain': 'logos:langchain-icon',
  'CrewAI': 'logos:crewai',
  'AutoGen': 'mdi:robot-excited-outline',
  'MCP': 'logos:model-context-protocol-icon',
  'AI agents': 'mdi:robot-outline',
  'multi-agent systems': 'mdi:account-network-outline',
  'LLM applications': 'mdi:brain',
  'RAG': 'mdi:database-search-outline',
  'prompt engineering': 'mdi:text-box-edit-outline',
  'embeddings': 'mdi:vector-point',
  'vector databases': 'mdi:database-outline',
  'OpenAI API': 'logos:openai-icon',
  'Azure OpenAI': 'logos:microsoft-azure',
  'Hugging Face': 'logos:hugging-face-icon',
  'LLM evaluation': 'mdi:check-decagram-outline',
  'guardrails': 'mdi:shield-check-outline',
  'Langfuse': 'logos:langfuse-icon',
  'LangSmith': 'thesvg-color:langsmith-langchain',
  'token and cost monitoring': 'mdi:chart-line',
  'model tracing': 'mdi:timeline-check-outline',
  'Azure': 'logos:microsoft-azure',
  'Pandas': 'logos:pandas-icon',
  'NumPy': 'logos:numpy',
  'EDA': 'mdi:chart-scatter-plot',
  'data preprocessing': 'mdi:filter-cog-outline',
  'regression': 'mdi:chart-bell-curve',
  'time-series forecasting': 'mdi:chart-timeline-variant',
  'Tableau': 'logos:tableau-icon',
  'Power BI': 'logos:microsoft-power-bi',
  'Matplotlib': 'logos:matplotlib-icon',
  'Seaborn': 'logos:seaborn-icon',
  'Python': 'logos:python',
  'FastAPI': 'logos:fastapi-icon',
  'Flask': 'simple-icons:flask',
  'REST APIs': 'mdi:api',
  'SQL': 'mdi:database',
  'PostgreSQL': 'logos:postgresql',
  'MongoDB': 'logos:mongodb-icon',
  'Redis': 'logos:redis',
  'Kafka': 'logos:kafka-icon',
  'Supabase': 'logos:supabase-icon',
  'Pydantic': 'logos:pydantic-icon',
  'OAuth 2.0': 'logos:oauth',
  'JWT': 'logos:jwt-icon',
  'microservices': 'mdi:server-network',
  'SFTP': 'mdi:folder-arrow-up-down-outline',
  'Docker': 'logos:docker-icon',
  'CI/CD': 'mdi:source-branch-sync',
  'Git': 'logos:git-icon',
  'Linux': 'logos:linux-tux',
  'API testing': 'mdi:api',
  'unit testing': 'mdi:test-tube',
  'OpenAI Codex': 'thesvg-color:codex-openai',
  'Claude Code': 'logos:claude-code',
  'Apache JMeter': 'thesvg-color:apache-jmeter',
  'IBM Business Automation Workflow': 'logos:ibm',
  'HTML5': 'logos:html-5',
  'CSS3': 'logos:css',
  'JavaScript': 'logos:javascript',
}

const outDir = join(process.cwd(), 'public', 'images', 'skill-icons')
await mkdir(outDir, { recursive: true })

const slug = (term) => term.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const conceptColors = ['#f13a24', '#2254a3', '#137961', '#8c3c9b']
const failures = []
let index = 0

for (const [term, id] of Object.entries(sources)) {
  const [prefix, name] = id.split(':')
  const url = new URL(`https://api.iconify.design/${prefix}/${name}.svg`)
  if (prefix === 'mdi' || prefix === 'simple-icons') {
    url.searchParams.set('color', conceptColors[index % conceptColors.length])
  }
  index++
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const svg = await response.text()
    if (!svg.startsWith('<svg')) throw new Error('Response is not SVG')
    await writeFile(join(outDir, `${slug(term)}.svg`), svg)
  } catch (error) {
    failures.push(`${term} (${id}): ${error.message}`)
  }
}

if (failures.length) {
  console.error(failures.join('\n'))
  process.exitCode = 1
} else {
  console.log(`Saved ${Object.keys(sources).length} local skill icons.`)
}
