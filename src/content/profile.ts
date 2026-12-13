const foundationCapabilities = [
  { label: 'Interfaces', anchor: 'React · Next.js', tools: ['React', 'Redux', 'Next.js', 'AngularJS 1.6', 'Angular 2+', 'Konva'], description: 'Connect user needs to accessible interfaces, clear feedback and recovery when something fails.' },
  { label: 'Applications', anchor: 'Node.js · APIs', tools: ['Node.js', 'Express.js', 'JavaScript', 'Python (proofs of concept)'], description: 'Define service boundaries, validate access and handle failures across APIs and integrations.' },
  { label: 'Data', anchor: 'MySQL · MongoDB', tools: ['MySQL', 'MongoDB', 'Firebase'], description: 'Choose data models around access, consistency and queries, with useful context for application and AI workflows.' },
] as const;

const engineeringFoundations = {
  label: 'Engineering foundations',
  tools: ['System design', 'Data modelling', 'Architecture trade-offs', 'Debugging & testing'],
} as const;

const aiProviders = ['OpenAI', 'Gemini'] as const;
const aiDevelopmentTools = ['Codex', 'Claude', 'Cursor'] as const;
const managementCapabilities = {
  label: 'Engineering management',
  tools: ['Development, design & support', 'Delivery planning', 'Sales & client coordination', 'Process improvement'],
} as const;
const aiCapabilities = [
  { label: 'LLM applications', tools: [...aiProviders, 'Prompt & context engineering', 'Structured outputs', 'Tool calling'] },
  { label: 'Retrieval & multimodal', tools: ['RAG', 'Embeddings', 'Vector search', 'Document & image processing', 'Image generation'] },
  { label: 'Reliability & integrations', tools: ['Output validation', 'Permissions & approvals', 'Usage & cost tracking', 'MCP tooling'] },
  { label: 'AI-assisted engineering', tools: aiDevelopmentTools },
] as const;

export const requirementSample = {
  title: 'Add a CSV export to the monthly report',
  requestedBy: 'Sales',
  due: '18 May',
  status: 'In progress',
} as const;

export const profile = {
  name: 'Dnyaneshwar Garudkar',
  role: 'Engineering Manager',
  employer: 'Relfor Labs Pvt. Ltd.',
  location: 'Pune, India',
  email: 'garudkardnyaneshwar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dnyaneshwar-garudkar/',
  verifiedOn: '15 November 2026',
  focus: ['Engineering leadership.', 'Hands-on delivery.'],
  sharingHeadline: 'Engineering is how I see the world.',
  introduction: '8+ years in software engineering. I manage development, design and support, coordinate with sales and clients, and stay hands-on across full-stack and AI applications.',
  summary: '8+ years in software engineering. I lead development, design and support, coordinate with sales and clients, and build internal tools and AI applications.',
  appliedAIWork: {
    resumeTitle: 'Conversational AI & retrieval',
    resumeDescription: 'Built conversational chatbots end to end. Broader AI work includes Firebase-backed RAG, embeddings, vector search, and tool calling.',
  },
  frontendWork: {
    title: 'Frontend modernization & image editing',
    description: 'Migrated AngularJS and Angular code to React and built new React features within existing Angular apps. Independently built a Konva-based image editor end to end.',
  },
  managementScope: ['Development, design & support', 'Sales & client coordination', 'Internal tools & process improvement'],
  aiProviders,
  aiDevelopmentTools,
  softwareFoundation: foundationCapabilities.flatMap(group => group.tools),
  managementCapabilities,
  engineeringFoundations,
  aiCapabilities,
  expertise: [
    managementCapabilities,
    engineeringFoundations,
    { label: 'Full-stack development', tools: foundationCapabilities.flatMap(group => group.tools) },
    { label: 'Applied AI', tools: [...aiCapabilities[0].tools, ...aiCapabilities[1].tools] },
    { label: 'AI reliability & tooling', tools: [...aiCapabilities[2].tools, ...aiDevelopmentTools] },
  ],
  experience: [
    {
      title: 'Engineering Manager', from: 'May 2026', to: 'Present', year: '2026',
      story: 'One tool I built gives sales and development a shared view of requests, deadlines and progress.',
    },
    {
      title: 'Project Lead', from: 'February 2023', to: 'May 2026', year: '2023',
      story: 'I moved from building features to leading projects. One question I ask now is “What can we leave out and still solve the problem?”',
    },
    {
      title: 'Senior Product Developer', from: 'January 2022', to: 'February 2023', year: '2022',
      story: 'My work across both senior roles included documenting client needs and turning wireframes into working interfaces with designers.',
    },
    {
      title: 'Senior Software Engineer', from: 'September 2021', to: 'January 2022', year: '2021',
      story: 'Between 2021 and 2023, I co-designed a digital catalog’s architecture and led frontend development on an admin dashboard.',
    },
    {
      title: 'Associate Product Developer', from: 'April 2019', to: 'September 2021', year: '2019',
      story: 'Built offers, loyalty and multi-brand features for a point-of-sale system, maintained inventory dashboards, and developed a shared QR frontend for multiple sites.',
    },
    {
      title: 'Software Engineer', from: 'September 2018', to: 'March 2019', year: '2018',
      story: 'Built and maintained React and Redux e-commerce features and tested them across browsers and mobile devices.',
    },
  ],
  capabilities: [
    ...foundationCapabilities,
    { label: 'Applied AI', anchor: 'Context · tool calling', tools: ['AI integration', 'Workflow design'], description: 'Connect models to useful context and bounded workflows. Validate outputs, keep human review and plan for failure.' },
  ],
  engineeringFlows: [
    { label: 'End-to-end delivery', stages: [
      { label: 'Plan', detail: 'Requirements · priorities' },
      { label: 'Build', detail: 'Design · development' },
      { label: 'Support', detail: 'Issues · follow-through' },
    ] },
    { label: 'Cross-team coordination', stages: [
      { label: 'Listen', detail: 'Sales · client needs' },
      { label: 'Align', detail: 'Scope · deadlines' },
      { label: 'Track', detail: 'Planned · active · done' },
    ] },
    { label: 'Applied AI', stages: [
      { label: 'Integrate', detail: aiProviders.join(' · ') },
      { label: 'Connect', detail: 'RAG · tool calling' },
      { label: 'Control', detail: 'Validation · usage · cost' },
    ] },
  ],
  education: [
    {
      qualification: 'Postgraduate Diploma, Advanced Computing',
      subject: 'Advanced Computing',
      award: 'Postgraduate Diploma',
      institution: 'SunBeam Institute of Information Technology, Pune-Karad',
      period: 'February 2018 - August 2018',
    },
    {
      qualification: 'Bachelor of Engineering, Mechanical Engineering',
      subject: 'Mechanical Engineering',
      award: 'Bachelor of Engineering',
      institution: "Shivnagar Vidya Prasarak Mandal’s College of Engineering",
      period: 'June 2013 - June 2017',
    },
  ],
} as const;
