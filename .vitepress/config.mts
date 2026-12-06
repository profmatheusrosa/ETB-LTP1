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
      { text: 'Início', link: '/' },
      { text: 'Teoria', link: '/teoria/modulo1/modulo1' },
      { text: 'Exercícios', link: '/exercicios/01_exercicios_entrada_saida_dados' },
      { text: 'Projetos', link: '/projetos/projetoA1/projetoA1' },
    ],
    sidebar: {
      '/teoria/': [{ text: 'Teoria', collapsed: false, items: markdownItems('teoria') }],
      '/exercicios/': [{ text: 'Exercícios', collapsed: false, items: markdownItems('exercicios') }],
      '/projetos/': [{ text: 'Projetos', collapsed: false, items: markdownItems('projetos') }],
    },
    outline: [2, 3],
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
