<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { findArticle, getHubTags, getTagName, tagSlug } from '../data/localize'
import BreadcrumbNav from '../components/BreadcrumbNav.vue'
import CtaSection from '../components/CtaSection.vue'
import { useI18n, absoluteUrl } from '../i18n'
import WeightConverter from '../components/WeightConverter.vue'

const route = useRoute()
const { t, locale, p } = useI18n()

const article = computed(() => findArticle(route.params.slug, locale.value))
const coverUsesNativeRatio = computed(() => article.value?.slug === 'epdm-vs-natural-rubber-tyre-valves')
const coverContainsImage = computed(() => article.value?.coverFit === 'contain')
const coverImageClass = computed(() => coverContainsImage.value
  ? 'aspect-[4/3] object-contain bg-white'
  : coverUsesNativeRatio.value ? 'aspect-video object-cover' : 'aspect-[21/9] object-cover')

// Product page each article's cover image links to
const productLinks = {
  'pvr40-vs-pvr50-vs-pvr70-valve-stems': '/products/tyre-valves/pvr70-pvr60-pvr50-pvr40-valve-stem/',
  'tr552-valve-stem-guide': '/products/tyre-valves/tr552-clamp-in-valve/',
  'trj650-03-valve-stem-guide': '/products/tyre-valves/trj650-03-valve/',
  'tyre-valve-cores': '/products/tyre-valves/passenger-car-light-truck-valves/',
  'tyre-valve-caps': '/products/tyre-valves/',
  'tyre-valve-sizes-dimensions': '/products/tyre-valves/',
  'clip-on-wheel-weights-guide': '/products/wheel-balancing-weights/fe-wheel-balancing-weights/',
  'clip-on-wheel-weight-profiles': '/products/wheel-balancing-weights/fe-wheel-balancing-weights/',
  'clip-on-wheel-weights-durability': '/products/wheel-balancing-weights/fe-wheel-balancing-weights/',
  'adhesive-stick-on-wheel-weights-guide': '/products/wheel-balancing-weights/',
  'stick-on-wheel-weights-fall-off': '/products/wheel-balancing-weights/',
  'wheel-weight-tape-comparison': '/products/wheel-balancing-weights/',
  'adhesive-wheel-weight-sizes': '/products/wheel-balancing-weights/',
  'wheel-weight-manufacturers': '/products/wheel-balancing-weights/',
  'wheel-weight-guide': '/products/wheel-balancing-weights/',
  'tyre-valve-guide': '/products/tyre-valves/',
  'tr161-valve-stem': '/products/tyre-valves/tr161-valve-stem/',
  'v3-20-4-valve-stem': '/products/tyre-valves/v3-20-4-clamp-in-valve/',
  'tpms-maintenance': '/products/tpms/tpms-valve-stem/',
  'tyre-patch-vs-plug': '/products/tyre-patch/',
  'seal-string-repair': '/products/tyre-seal-string/',
  'ordering-guide': '/products/',
  'us-vs-eu-style-tire-patch': '/products/tyre-patch/',
  'tr413-vs-tr414-tyre-valve': '/products/tyre-valves/tr414-tyre-valve/',
  'fe-vs-pb-wheel-weights': '/products/wheel-balancing-weights/',
  'mushroom-plug-vs-seal-string': '/products/mushroom-patch-plug/',
}
const coverLink = computed(() => (productLinks[route.params.slug] ? p(productLinks[route.params.slug]) : null))

const hubTagSlugs = computed(() => new Set(getHubTags(locale.value).map((tag) => tag.slug)))
const isHubTag = (name) => hubTagSlugs.value.has(tagSlug(name))

const crumbs = computed(() => [
  { label: t('common.home'), path: p('/') },
  { label: t('nav.news'), path: p('/news') },
  { label: article.value?.title || '' },
])

useHead(() => {
  const url = absoluteUrl(`/news/${route.params.slug}/`)
  const scripts = []
  if (article.value) {
    scripts.push({
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.value.title,
        description: article.value.desc,
        image: article.value.img ? `https://centurymanufacture.com${article.value.img}` : undefined,
        datePublished: article.value.dateISO,
        inLanguage: locale.value,
        author: { '@id': 'https://centurymanufacture.com/#organization' },
        publisher: { '@id': 'https://centurymanufacture.com/#organization' },
        mainEntityOfPage: url,
      }),
    })
  }
  if (article.value?.faq?.length) {
    scripts.push({
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: article.value.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }),
    })
  }
  scripts.push({
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.value.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.label,
        item: c.path ? `https://centurymanufacture.com${c.path}${c.path.endsWith('/') ? '' : '/'}` : url,
      })),
    }),
  })
  return {
    title: `${article.value?.seoTitle || article.value?.title || t('nav.news')} | Century Auto Parts`,
    meta: [
      { name: 'description', content: article.value?.seoDescription || article.value?.desc || '' },
      { name: 'keywords', content: article.value?.seoKeywords || '' },
      { property: 'og:title', content: `${article.value?.seoTitle || article.value?.title || t('nav.news')} | Century Auto Parts` },
      { property: 'og:description', content: article.value?.seoDescription || article.value?.desc || '' },
      { property: 'og:type', content: 'article' },
      { property: 'og:url', content: url },
      { property: 'og:image', content: `https://centurymanufacture.com${article.value?.img || '/images/factory.webp'}` },
      { property: 'og:image:alt', content: article.value?.imgAlt || 'Century Auto Parts' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:image', content: `https://centurymanufacture.com${article.value?.img || '/images/factory.webp'}` },
    ],
    link: [
      { rel: 'canonical', href: url },
    ],
    script: scripts,
  }
})
</script>

<template>
  <div v-if="article">
    <section class="relative bg-gradient-to-br from-[#1A1A2E] via-[#2B2B45] to-[#4A2B1A] text-white">
      <div class="container-app pt-36 pb-20 md:pt-40 md:pb-24 text-center">
        <div class="text-3xl md:text-4xl font-bold mb-4">{{ t('article.heroTitle') }}</div>
        <p class="text-gray-300">{{ t('article.heroSubtitle') }}</p>
      </div>
    </section>

    <article class="py-14">
      <div class="container-app max-w-4xl">
        <BreadcrumbNav :items="crumbs" />

        <header class="mb-8">
          <div class="flex flex-wrap gap-1.5 mb-3">
            <template v-for="tag in article.tags" :key="tag">
              <RouterLink v-if="isHubTag(tag)" :to="p(`/news/tag/${tagSlug(tag)}/`)" class="tag hover:bg-orange-100 transition">{{ getTagName(tag, locale) }}</RouterLink>
              <span v-else class="tag">{{ getTagName(tag, locale) }}</span>
            </template>
          </div>
          <h1 class="text-3xl font-bold text-[#1A1A2E] leading-tight mb-4">{{ article.title }}</h1>
          <div class="text-sm text-gray-400">{{ article.date }} &middot; {{ t('article.by') }}</div>
        </header>

        <div class="rounded-lg overflow-hidden shadow-card mb-10">
          <RouterLink v-if="coverLink" :to="coverLink" :aria-label="t('home.hero.shopBanner', { name: article.imgAlt })" class="block group relative">
            <img :src="article.img" :alt="article.imgAlt" :width="coverContainsImage ? 1200 : coverUsesNativeRatio ? 1672 : 1600" :height="coverContainsImage ? 1200 : coverUsesNativeRatio ? 941 : 686" fetchpriority="high" decoding="async" class="w-full transition-transform duration-500" :class="[coverImageClass, { 'group-hover:scale-[1.02]': !coverContainsImage }]">
            <span class="absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#FF6B00] text-white text-sm font-medium px-4 py-2 rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">{{ t('common.shopProducts') }} &rarr;</span>
          </RouterLink>
          <img v-else :src="article.img" :alt="article.imgAlt" :width="coverContainsImage ? 1200 : coverUsesNativeRatio ? 1672 : 1600" :height="coverContainsImage ? 1200 : coverUsesNativeRatio ? 941 : 686" fetchpriority="high" decoding="async" class="w-full" :class="coverImageClass">
        </div>

        <WeightConverter v-if="route.params.slug === 'wheel-weight-conversion-chart'" class="mb-8" />

        <div class="article-content" v-html="article.content"></div>

        <div v-if="article.faq && article.faq.length" class="mt-10">
          <h2 class="text-2xl font-bold text-[#1A1A2E] mb-5">{{ t('article.faq') }}</h2>
          <div class="space-y-4">
            <div v-for="f in article.faq" :key="f.q" class="card p-6">
              <h3 class="font-semibold text-[#1A1A2E] mb-2">{{ f.q }}</h3>
              <p class="text-gray-500 leading-relaxed">{{ f.a }}</p>
            </div>
          </div>
        </div>

        <footer class="mt-12 pt-6 border-t border-gray-200">
          <h3 class="text-xl font-bold text-[#1A1A2E] mb-5">{{ t('article.related') }}</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div v-for="r in article.related" :key="r.slug" class="card reveal p-5">
              <span class="tag mb-2 inline-block">{{ getTagName(r.tag, locale) }}</span>
              <h4 class="font-semibold text-[#1A1A2E] mb-1 leading-snug">{{ r.title }}</h4>
              <div class="text-xs text-gray-400 mb-2">{{ r.date }}</div>
              <p class="text-sm text-gray-500 mb-3">{{ r.desc }}</p>
              <RouterLink :to="p(`/news/${r.slug}/`)" class="text-[#FF6B00] text-sm font-medium hover:underline">{{ t('common.readMore') }} &rarr;</RouterLink>
            </div>
          </div>
          <div class="mt-8">
            <RouterLink :to="p('/news/')" class="btn border border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white">&#8592; {{ t('article.backToNews') }}</RouterLink>
          </div>
        </footer>
      </div>
    </article>
    <CtaSection :heading="t('article.ctaHeading')" />
  </div>
</template>
