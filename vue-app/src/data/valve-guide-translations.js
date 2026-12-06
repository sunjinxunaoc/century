// Shared catalogue tables keep model dimensions identical across languages.
// All reader-facing copy, including headings, FAQs and table labels, is localised.
import { valveGuideCopy } from './valve-guide-copy.js'

const guides = [
  {
    slug: 'pvr40-vs-pvr50-vs-pvr70-valve-stems',
    product: 'pvr70-pvr60-pvr50-pvr40-valve-stem',
    related: 'tyre-valve-sizes-dimensions',
    models: ['pvr40-motorcycle-valve', 'pvr50-motorcycle-valve', 'pvr60-motorcycle-valve', 'pvr70-motorcycle-valve'],
    rows: [['PVR40', '8.3–9 mm', '45° / 90°', '65 psi'], ['PVR50', '9.5–10 mm', '45° / 90°', '65 psi'], ['PVR60', '10–10.5 mm', '45° / 90°', '65 psi'], ['PVR70', '11.5 mm', '45° / 90°', '65 psi']],
    columns: [0, 1, 2, 3],
  },
  {
    slug: 'tr552-valve-stem-guide',
    product: 'tr552-clamp-in-valve',
    related: 'commercial-truck-valve-factory-china',
    rows: [['TR552', '32 mm', '9.7 mm'], ['TR553', '58.5 mm', '9.7 mm'], ['TR554', '73 mm', '9.7 mm'], ['TR555', '89 mm', '9.7 mm'], ['TR556', '108.5 mm', '9.7 mm'], ['TR557', '119.5 mm', '9.7 mm']],
    columns: [0, 4, 1],
  },
  {
    slug: 'trj650-03-valve-stem-guide',
    product: 'trj650-03-valve',
    related: 'large-bore-valve-manufacturers-china',
    rows: [['TRJ650-03', '27 mm', '79 mm', '80°', '20.5 mm'], ['TRJ651-03', '32 mm', '119 mm', '90°', '20.5 mm'], ['TRJ653-03', '27 mm', '64 mm', '80°', '20.5 mm'], ['TRJ654-03', '27 mm', '79 mm', '60°', '20.5 mm'], ['TRJ657-03', '27 mm', '102 mm', '80°', '20.5 mm']],
    columns: [0, 4, 5, 2, 1],
  },
]

const escape = (text) => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const link = (path, text) => `<a href="${path}">${escape(text)}</a>`

function buildArticle(copy, common, guide) {
  const table = `<div class="table-wrap"><table><thead><tr>${guide.columns.map(i => `<th>${escape(common.columns[i])}</th>`).join('')}</tr></thead><tbody>${guide.rows.map((row, index) => `<tr>${row.map((value, col) => `<td>${col === 0 && guide.models ? link(`/products/tyre-valves/${guide.models[index]}/`, value) : escape(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  const sections = copy.paragraphs.map((text, i) => `${i ? `<h2>${escape(common.headings[i - 1])}</h2>` : ''}<p>${escape(text)}</p>${i === 0 ? table : ''}`).join('\n')
  const componentLink = guide.slug === 'trj650-03-valve-stem-guide'
    ? `<p>${link('/products/tyre-valves/trj650-02-trj650-03-large-bore-swivel-valve/', common.components)}</p>` : ''
  return {
    title: copy.title,
    seoTitle: copy.title,
    desc: copy.desc,
    seoDescription: copy.desc,
    seoKeywords: `${copy.title}, ${guide.rows.map(row => row[0]).join(', ')}`,
    imgAlt: copy.alt,
    date: common.date,
    faq: copy.faq.map(([q, a]) => ({ q, a })),
    content: `${sections}${componentLink}
      <p>${link(`/products/tyre-valves/${guide.product}/`, common.product)} · ${link(`/news/${guide.related}/`, common.related)} · ${link('/contact/', common.contact)}</p>
      <div class="sources"><strong>${escape(common.sources)}</strong><p>${escape(common.sourceNote)} ${link(`/products/tyre-valves/${guide.product}/`, common.product)}</p></div>`,
  }
}

export const valveGuideTranslations = Object.fromEntries(Object.entries(valveGuideCopy).map(([locale, { common, articles }]) => [
  locale, Object.fromEntries(guides.map((guide, i) => [guide.slug, buildArticle(articles[i], common, guide)])),
]))
