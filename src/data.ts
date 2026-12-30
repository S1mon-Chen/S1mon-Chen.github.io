import { getCollection } from 'astro:content'

export const courses = [
  {
    code: 'SE3331',
    title: 'Computer Systems Engineering',
    repo: 'CSE-fa26',
    topics: 'File systems, distributed consensus, and inference serving'
  },
  {
    code: 'SE3355',
    title: 'Compiler Principles and Techniques',
    repo: 'Compilers-fa26',
    topics: 'Parsing, type systems, optimization, and register allocation'
  },
  {
    code: 'SE3308',
    title: 'Algorithm Design',
    repo: 'Algorithms-fa26',
    topics: 'Graph algorithms, dynamic programming, and linear programming'
  },
  {
    code: 'SE3353',
    title: 'Application Systems Architecture',
    repo: 'CHP-fa26',
    topics: 'Message queues, caching, and distributed transactions'
  },
  {
    code: 'SE3309',
    title: 'Internet Product Development and Operations',
    repo: 'RR-fa26',
    topics: 'Service architecture, software delivery, and operations'
  },
  {
    code: 'MATH1205',
    title: 'Linear Algebra',
    repo: 'LA-fa26',
    topics: 'Linear systems, vector spaces, and eigenvalues'
  }
]

export const selfStudy = [
  {
    code: 'CS231n',
    title: 'Deep Learning for Computer Vision',
    repo: 'CS231n-sp25',
    topics: 'Stanford course materials · Spring 2025 edition'
  },
  {
    code: 'CS61A',
    title: 'The Structure and Interpretation of Computer Programs',
    repo: 'CS61A-fa20',
    topics: 'UC Berkeley course materials · Fall 2020 edition'
  }
]

export function courseFor(code: string) {
  const course = [...courses, ...selfStudy].find((item) => item.code === code)
  if (!course) throw new Error(`No course found for ${code}`)
  return course
}

export async function getProjects() {
  const projects = await getCollection('projects')
  return projects.sort((a, b) => a.data.order - b.data.order)
}
