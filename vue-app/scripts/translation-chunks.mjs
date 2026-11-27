// Split large article dictionaries at build time without changing synchronous
// catalogue access or the SSG renderer. Each group can be cached independently.
export function translationChunks() {
  const modules = new Map()
  const prefix = '\0translation-article:'
  return {
    name: 'translation-article-chunks',
    apply: 'build',
    resolveId(id) {
      if (id.startsWith(prefix)) return id
    },
    load(id) {
      return modules.get(id)
    },
    transform(code, id) {
      const match = id.replaceAll('\\', '/').match(/\/src\/data\/([a-z]{2})\/articles\.js$/)
      if (!match) return
      // Rollup ignores a leading BOM when calculating AST offsets.
      code = code.replace(/^\uFEFF/, '')
      const ast = this.parse(code)
      const declaration = ast.body.find(node => node.type === 'ExportDefaultDeclaration')?.declaration
      if (declaration?.type !== 'ObjectExpression') return
      const articles = declaration.properties.find(node => (node.key.name || node.key.value) === 'articles')
      if (articles?.value.type !== 'ObjectExpression') return
      const imports = []
      const entries = articles.value.properties.map((property, index) => {
        const moduleId = `${prefix}${match[1]}:${index}`
        modules.set(moduleId, `export default ${code.slice(property.value.start, property.value.end)}`)
        imports.push(`import article${index} from ${JSON.stringify(moduleId)};`)
        return `${code.slice(property.key.start, property.key.end)}: article${index}`
      })
      return {
        code: imports.join('\n') + '\n' + code.slice(0, articles.value.start) +
          `{${entries.join(',')}}` + code.slice(articles.value.end),
        map: null,
      }
    },
  }
}

export function dataChunk(id) {
  const article = id.match(/^\0translation-article:([a-z]{2}):(\d+)$/)
  if (article) return `articles-${article[1]}-${Math.floor(Number(article[2]) / 5) + 1}`
  const normalized = id.replaceAll('\\', '/')
  const data = normalized.match(/\/src\/data\/(?:([a-z]{2})\/)?(products|articles|categories)\.js$/)
  if (data) return `${data[2]}-${data[1] || 'en'}`
  const ui = normalized.match(/\/src\/i18n\/([a-z]{2})\.js$/)
  if (ui) return `messages-${ui[1]}`
}
