// All portfolio copy and media in one place.
// Every piece of content from the original Vite site lives here, unchanged.

export const profile = {
  name: 'Eswar Anand',
  first: 'ESWAR',
  last: 'ANAND',
  roles: ['Visual Storyteller', 'Video Editor', 'Graphic Designer', 'AI Native Creator'],
  bio: [
    "Editing, design, storytelling, and AI are things I'm learning.",
    'Cinema is the reason I wanted to learn them in the first place',
  ],
  portrait: '/Images/me.jpeg',
  logo: '/Images/logo.png',
};

export type VideoProject = {
  id: number;
  title: string;
  description: string;
  videoUrl: string;
  aspectRatio: '16/9' | '4/3';
};

export const videoProjects: VideoProject[] = [
  { id: 1, title: 'L1 Sequence', description: 'Landscape Edit // Narrative Pacing (16:9)', videoUrl: '/Videos/L1.mp4', aspectRatio: '16/9' },
  { id: 2, title: 'R1 Sequence', description: 'Standard Concept // Mood & Tone (4:3)', videoUrl: '/Videos/R1.mp4', aspectRatio: '4/3' },
  { id: 3, title: 'L2 Sequence', description: 'Standard Montage // Speed Ramps & Color (4:3)', videoUrl: '/Videos/L2.mp4', aspectRatio: '4/3' },
  { id: 4, title: 'R2 Sequence', description: 'Landscape Story // High-Retention Flow (16:9)', videoUrl: '/Videos/R2.mp4', aspectRatio: '16/9' },
];

export const gallery = [
  { src: '/Images/1.jpg', alt: 'Scene 3 - Frame 1', w: 736, h: 1308 },
  { src: '/Images/2.jpg', alt: 'Scene 3 - Frame 2', w: 736, h: 1308 },
  { src: '/Images/3.jpg', alt: 'Scene 3 - Frame 3', w: 1080, h: 1920 },
  { src: '/Images/4.jpg', alt: 'Scene 3 - Frame 4', w: 736, h: 1309 },
  { src: '/Images/5.jpg', alt: 'Scene 3 - Frame 5', w: 1080, h: 1920 },
  { src: '/Images/6.jpg', alt: 'Scene 3 - Frame 6', w: 1920, h: 1080 },
  { src: '/Images/7.jpg', alt: 'Scene 3 - Frame 7', w: 1634, h: 919 },
];

export const workflow = {
  badge: 'Top 10 / 6,000+',
  tabs: ['CHALLENGE BRIEF', 'MY APPROACH', 'STORYBOARDING', 'MOODBOARD', 'FINAL OUTPUT'],
  brief: {
    for: 'For Team Pradeep Ranganathan',
    label: 'AI Artist Challenge',
    text: "We show a remote, the camera zooms in to the remote. Inside the remote a Pixar style ant bites the wire, looks at the camera and winks. The background is realistic but only the ant should be in the pixar style. Now Pradeep comes and takes the remote and presses a button, a shock hits, he gets into the TV with the remote, he is in a historical battle field. His costume changes according to the historical world with the crown. He runs from the war, fights some people and escapes. Then he presses the next channel button, and now goes to the cartoon world in a stylish 3D animation / anime style. Now Pradeep is in a museum, it's a futuristic gadget museum, some masked men come to steal the gadget, Pradeep stops them. He fights with comical stylish action. Now he presses the turn off button. He comes out to the normal world. At the end we cut back inside the remote and the Pixar style ant winks again.",
  },
  approach: [
    { n: '01', title: 'MUSIC & EMOTIONAL PACING', text: 'I usually start with the music because it helps me understand the pace and emotion before I begin creating anything.' },
    { n: '02', title: 'CHARACTER & SCENE VISUALS', text: 'Once the mood is clear, I focus on keeping the characters consistent and generate the visuals needed for each scene.' },
    { n: '03', title: 'TIMELINE & EDITING FINESSE', text: 'After that, I bring everything into the timeline and fine-tune it with transitions, keyframes, speed ramps, and effects until it feels smooth and connected.' },
    { n: '04', title: 'CREATIVE DIRECTION', text: 'For me, AI is just a tool. The vision, pacing, and storytelling still come from the creative decisions made throughout the process.' },
  ],
  storyboard: '/Workflow/Storyboard.png',
  moodboard: '/Workflow/Moodboard.png',
  output: '/Workflow/Output.mp4',
};

export const toolCategories = [
  { category: 'Video Editing', tagline: 'Post-Production & Cutting', tools: [
    { name: 'Premiere Pro', sub: 'Edit • Pace • Polish', logo: '/logos/pr.png' },
    { name: 'CapCut', sub: 'Shorts • Engage • Accelerate', logo: '/logos/capcut.png' },
  ] },
  { category: 'Graphic Designing', tagline: 'Visual Art & Keyframes', tools: [
    { name: 'Photoshop', sub: 'Design • Composite • Transform', logo: '/logos/ps.png' },
    { name: 'Canva', sub: 'Brand • Layout • Publish', logo: '/logos/canva.png' },
  ] },
  { category: 'Task Management', tagline: 'Workspace & Project Sprints', tools: [
    { name: 'Notion', sub: 'Plan • Organize • Document', logo: '/logos/notion.svg', invert: true },
    { name: 'Linear', sub: 'Track • Prioritize • Deliver', logo: '/logos/linearr.png' },
  ] },
  { category: 'AI Tools', tagline: 'LLMs & Creative Intelligence', tools: [
    { name: 'ChatGPT', sub: 'Research • Brainstorm • Explore', logo: '/logos/gpt.png', invert: true },
    { name: 'Claude AI', sub: 'Think • Structure • Reason', logo: '/logos/claude logo.svg' },
  ] },
  { category: 'AI Creation', tagline: 'Generative Engines & Synthesis', tools: [
    { name: 'Google Flow', sub: 'Visualize • Generate • Direct', logo: '/logos/flow.webp' },
    { name: 'Kling AI', sub: 'Stylize • Simulate • Evolve', logo: '/logos/kling.png' },
  ] },
  { category: 'AI Driven Motion Graphics', tagline: 'Programmatic HUDs & Pre-vis', tools: [
    { name: 'HyperFrames', sub: 'Motion • Enhance • Elevate', logo: '/logos/hyperframes.png' },
    { name: 'Remotion', sub: 'Compose • Automate • Render', logo: '/logos/remotion.png' },
  ] },
] as const;

export const experience = [
  { company: 'Crea8tiv', role: 'Video Editor', logo: '/Images/e1.png', description: 'This is where I built my foundation in editing, storytelling, and production workflows.' },
  { company: 'PXL Brain', role: 'AI Native Creator', logo: '/Images/e2.png', description: 'Today I combine traditional editing with AI workflows to create faster and more scalable visual content.' },
];

export const ventures = [
  {
    title: 'Program Professor',
    role: 'Shooting • Editing • Branding • Visual Identity',
    logo: '/Images/b1.png',
    desc: 'An educational platform simplifying technical concepts, where I handled shooting, editing, branding, and visual identity.',
    platform: 'youtube' as const,
    url: 'https://youtube.com/@programprofessor?si=vdMzaDcvTqxYrAIE',
  },
  {
    title: 'Mixchar',
    role: 'Film Edits • Visual Storytelling • Posters',
    logo: '/Images/b2.png',
    desc: 'A cinema-first creative page where I explore film edits, visual storytelling, posters, and content inspired by the movies I love.',
    platform: 'instagram' as const,
    url: 'https://www.instagram.com/eswars.mixchar?igsh=MXY1d29vZGJkZnp2bQ==',
  },
];

export const achievements = [1, 2, 3, 4, 5, 6].map((i) => ({
  src: `/ecti/${i}.png`,
  title: `Journey Achievement 0${i}`,
}));

export const contact = {
  heading: "LET'S CREATE SOMETHING MEANINGFUL",
  text: "Cinema is something I'm genuinely passionate about, and I'd love to be part of a team that shares the same passion. I'm looking forward to contributing, learning, and growing with every project that comes my way. I know there's still so much for me to learn, and that's exactly what excites me about this journey. I hope we get the chance to learn, grow, and make great cinema together.",
  email: 'eswaranand1999@gmail.com',
  phone: '+91 63694 89951',
  phoneHref: 'tel:+916369489951',
  instagram: 'eswaranand_',
  instagramUrl: 'https://instagram.com/eswaranand_',
};

export const nav = [
  { id: 'editing-room', label: 'VIDEOS', scene: '02' },
  { id: 'storytelling', label: 'GALLERY', scene: '03' },
  { id: 'ai-workflow', label: 'WORKFLOW', scene: '04' },
  { id: 'tools-stack', label: 'TOOLS', scene: '05' },
  { id: 'experience', label: 'EXPERIENCE', scene: '06' },
  { id: 'beyond-work', label: 'VENTURES', scene: '07' },
  { id: 'contact', label: 'CONTACT', scene: '08' },
];
