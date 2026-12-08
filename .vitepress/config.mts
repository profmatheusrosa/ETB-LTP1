import { readdirSync, readFileSync, statSync } from 'node:fs'
import { extname, join, relative, sep } from 'node:path'
import { defineConfig } from 'vitepress'

const root = process.cwd()

function markdownItems(directory: string): Array<Record<string, unknown>> {
  const absoluteDirectory = join(root, directory)

  return readdirSync(absoluteDirectory)
    .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))
    .flatMap((name) => {
      const absolutePath = join(absoluteDirectory, name)

      if (statSync(absolutePath).isDirectory()) {
        const children = markdownItems(relative(root, absolutePath))
        if (children.length === 0) return []

        const groupName = name
          .replace(/^projeto/i, 'Projeto ')
          .replace(/^modulo/i, 'Módulo ')
          .replace(/([a-z])([A-Z])/g, '$1 $2')

        return [{ text: groupName, collapsed: false, items: children }]
      }

      if (extname(name).toLowerCase() !== '.md' || name.toLowerCase() === 'readme.md') {
        return []
      }

      const markdown = readFileSync(absolutePath, 'utf8')
      const heading = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim()
      const text = heading || name.replace(/\.md$/i, '').replace(/[_-]+/g, ' ')
      const route = `/${relative(root, absolutePath).split(sep).join('/').replace(/\.md$/i, '')}`

      return [{ text, link: route }]
    })
}

function slugifyHeading(heading: string): string {
  return heading
    .replace(/<[^>]*>/g, '')
    .replace(/`([^`]*)`/g, '$1')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\\;:"'“”‘’<>,.?/]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/^(\d)/, '_$1')
    .toLowerCase()
}

function headingItems(markdown: string, route: string): Array<Record<string, unknown>> {
  const seen = new Map<string, number>()
  let currentSection: Record<string, unknown> | undefined
  const sectionItems: Array<Record<string, unknown>> = []

  for (const match of markdown.matchAll(/^(#{2,3})\s+(.+?)\s*#*\s*$/gm)) {
    const level = match[1].length
    const text = match[2].trim()
    const baseSlug = slugifyHeading(text)
    const count = seen.get(baseSlug) || 0
    seen.set(baseSlug, count + 1)
    const slug = count === 0 ? baseSlug : `${baseSlug}-${count}`
    const item: Record<string, unknown> = { text, link: `${route}#${slug}` }

    if (level === 2) {
      currentSection = item
      sectionItems.push(item)
    } else if (currentSection) {
      const children = (currentSection.items as Array<Record<string, unknown>> | undefined) || []
      children.push(item)
      currentSection.items = children
    }
  }

  return sectionItems
}

function theoryNavigation(): Array<Record<string, unknown>> {
  const theoryDirectory = join(root, 'teoria')
  const moduleDirectories = readdirSync(theoryDirectory)
    .map((name) => join(theoryDirectory, name))
    .filter((path) => statSync(path).isDirectory())
    .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))

  return moduleDirectories.flatMap((directory) => {
    const moduleFiles = readdirSync(directory)
      .filter((name) => extname(name).toLowerCase() === '.md')
      .sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true }))
    if (moduleFiles.length === 0) return []

    const directoryName = directory.split(sep).at(-1) || ''
    const indexFile = moduleFiles.find((file) => file.toLowerCase() === `${directoryName}.md`.toLowerCase()) || moduleFiles[0]
    const indexPath = join(directory, indexFile)
    const indexMarkdown = readFileSync(indexPath, 'utf8')
    const title = indexMarkdown.match(/^#\s+(.+)$/m)?.[1]?.trim() || directoryName
    const indexRoute = `/${relative(root, indexPath).split(sep).join('/').replace(/\.md$/i, '')}`
    const items: Array<Record<string, unknown>> = [{ text: 'Abrir módulo', link: indexRoute }]

    if (moduleFiles.length === 1) {
      items.push(...headingItems(indexMarkdown, indexRoute))
    } else {
      for (const file of moduleFiles) {
        if (file === indexFile) continue
        const absolutePath = join(directory, file)
        const markdown = readFileSync(absolutePath, 'utf8')
        const pageTitle = markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() || file
        const route = `/${relative(root, absolutePath).split(sep).join('/').replace(/\.md$/i, '')}`
        const page: Record<string, unknown> = { text: pageTitle, link: route }
        const subheadings = headingItems(markdown, route)
        if (subheadings.length > 0) page.items = subheadings
        items.push(page)
      }
    }

    return [{ text: title, collapsed: false, items }]
  })
}

const theorySidebar = [
  { text: 'Trilha teórica', link: '/' },
  ...theoryNavigation(),
]

export default defineConfig({
  lang: 'pt-BR',
  title: 'ETB · LTP1',
  description: 'Material de apoio da disciplina Linguagens e Técnicas de Programação I da ETB.',
  base: '/ETB-LTP1/',
  srcDir: '.',
  srcExclude: ['README.md'],
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Teoria', link: '/' },
      { text: 'Exercícios', link: '/exercicios/01_exercicios_entrada_saida_dados' },
      { text: 'Projetos', link: '/projetos/projetoA1/projetoA1' },
    ],
    sidebar: {
      '/': theorySidebar,
      '/teoria/': theorySidebar,
      '/exercicios/': [{ text: 'Exercícios', collapsed: false, items: markdownItems('exercicios') }],
      '/projetos/': [{ text: 'Projetos', collapsed: false, items: markdownItems('projetos') }],
    },
    outline: { level: [2, 3], label: 'Nesta página' },
    search: { provider: 'local' },
    editLink: {
      pattern: 'https://github.com/profmatheusrosa/ETB-LTP1/edit/main/:path',
      text: 'Editar esta página no GitHub',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/profmatheusrosa/ETB-LTP1' },
    ],
    footer: {
      message: 'Material de apoio da disciplina LTP1 · ETB',
      copyright: 'Conteúdo mantido neste repositório.',
    },
  },
})
