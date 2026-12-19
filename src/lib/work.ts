import { getCollection, type CollectionEntry } from 'astro:content'
export type RecordEntry = CollectionEntry<'projects'> | CollectionEntry<'examples'>
export type Work = RecordEntry['data']
export async function records(): Promise<RecordEntry[]> {
  const records: RecordEntry[] = (await getCollection('projects')).filter((e) => !e.data.demo)
  if (__STUDY__) records.push(...(await getCollection('examples')))
  const list = records
    .filter(({ data }) => !data.draft && (__STUDY__ || !data.demo))
    .sort(
      (a, b) =>
        Number(a.data.demo) - Number(b.data.demo) ||
        a.data.order - b.data.order ||
        a.data.slug.localeCompare(b.data.slug),
    )
  if (new Set(list.map((r) => r.data.slug)).size !== list.length)
    throw Error('Duplicate project slug')
  if (__STUDY__ && __COUNT__ !== null && list.length) {
    return Array.from({ length: __COUNT__ }, (_, i) => {
      const entry = list[i % list.length]
      if (i < list.length) return entry
      return {
        ...entry,
        data: {
          ...entry.data,
          slug: entry.data.slug + '-' + i,
          title: entry.data.title + ' / ' + (i + 1),
          cover: i % 4 ? entry.data.cover : undefined,
        },
      } as RecordEntry
    })
  }
  return list
}
export const work = async () => (await records()).map((item) => item.data)
export const pathFor = (item: Work) => '/work/' + item.slug + '/'
export const num = (i: number) => String(i).padStart(2, '0')
export const profile: {
  name: string
  role: string
  intro: string
  bio: string
  email?: string
  resume?: string
  links?: { label: string; href: string }[]
} = {
  name: 'Gavrila',
  role: 'Software Developer',
  intro:
    'I build simulations and design software systems. I start by mapping out the data, the rules and how the pieces fit together.',
  bio: 'Before I write code, I sketch the cases that could break my design. These are three of my favourite puzzles.',
}
export const details = {
  email: 'gavrilamko@gmail.com',
  summary: [
    'I’m an Informatics student who likes figuring out how things work and making them easier to use. I enjoy turning rough ideas into something people can test or build on, whether that means prototyping a tool or organizing a design.',
    'I bring curiosity, an eye for visual detail, and a habit of testing my assumptions.',
  ],
  experience: [
    {
      role: 'Junior AI Machine Learning Model Developer (Intern)',
      org: 'PT Cebes',
      time: 'Oct – Dec 2024',
      note: 'Helped build a Flask application that extracts education, work history, and skills from CVs.',
    },
    {
      role: 'Auditor Staff',
      org: 'Student Representative Council, Faculty of Engineering',
      time: '2022 – 2023',
      note: 'Drafted and reviewed proposals, activity reports, and meeting minutes.',
    },
  ],
  projects: [
    {
      title: 'GardaMBG',
      role: 'Lead Developer · Semifinalist, PIDI-DIGDAYA x Hackathon 2026',
      note: 'Led development of a prototype for Indonesia’s Free Nutritious Meals (MBG) program, designed to help kitchen vendors plan menus, compare ingredient costs, estimate nutrition, and track spending.',
    },
    {
      title: 'Stadium Defense',
      role: 'GDD Manager',
      note: 'Managed the master game design document for mechanics, progression, and development specifications for a foreign client.',
    },
    {
      title: 'AI-Driven Content Production Pipeline',
      role: 'Independent project',
      note: 'Architected an AI-powered media production framework, integrating storytelling, digital asset management, synthetic voice generation, and automated animation to streamline end-to-end audiovisual content production.',
    },
  ],
  education: [
    { school: 'University of Surabaya', program: 'Informatics, Cyber Security', time: '2022 – present' },
    { school: 'SMAK St. Hendrikus Surabaya', program: 'Science', time: '2019 – 2022' },
  ],
  stack: [
    {
      label: 'Software',
      items: ['Python', 'Rust', 'JavaScript', 'TypeScript', 'C#/.NET', 'Git', 'Three.js & WebGL'],
    },
    {
      label: 'AI & Automation',
      items: ['Generative AI', 'AI-Assisted Development', 'Prompt Engineering', 'Workflow Automation'],
    },
    {
      label: 'Game & Simulation',
      items: ['Unity', 'Game Systems Design', 'Agent-Based Simulation', 'Procedural Generation'],
    },
    {
      label: 'Creative Tech',
      items: ['Blender', 'Procedural 3D Animation', 'Digital Asset Management'],
    },
    {
      label: 'Research & QA',
      items: ['Rapid Prototyping', 'Software Testing', 'Data Analysis', 'Technical Documentation'],
    },
  ],
  competencies: [
    'Requirements analysis',
    'Research and evaluation',
    'Controlled experiments',
    'Project documentation',
    'Workflow design',
    'Prototyping',
    'Regression testing',
    'Visual design',
    'Report writing',
  ],
}
export const focus = profile.name + ' · ' + profile.role + '. ' + profile.intro
