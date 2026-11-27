<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../i18n'

const GRAMS_PER_OZ = 28.3495

const LABELS = {
  en: { title: 'Wheel weight converter', source: 'From', result: 'To', grams: 'Grams (g)', ounces: 'Ounces (oz)', swap: 'Swap direction', now: 'Converting', hint: 'Edit the From value - the To value updates instantly.' },
  es: { title: 'Conversor de contrapesos de rueda', source: 'Desde', result: 'Hasta', grams: 'Gramos (g)', ounces: 'Onzas (oz)', swap: 'Invertir dirección', now: 'Convirtiendo', hint: 'Edita el valor Desde: el valor Hasta se actualiza al instante.' },
  ar: { title: 'محول أوزان العجلات', source: 'من', result: 'إلى', grams: 'جرام (غ)', ounces: 'أونصة (أوقية)', swap: 'عكس الاتجاه', now: 'التحويل', hint: 'عدّل القيمة "من": ستتحدث القيمة "إلى" فورًا.' },
  de: { title: 'Radauswuchtgewicht-Umrechner', source: 'Von', result: 'Nach', grams: 'Gramm (g)', ounces: 'Unzen (oz)', swap: 'Richtung wechseln', now: 'Umrechnung', hint: 'Bearbeiten Sie den Von-Wert - der Nach-Wert aktualisiert sich sofort.' },
  pt: { title: 'Conversor de contrapesos de roda', source: 'De', result: 'Para', grams: 'Gramas (g)', ounces: 'Onças (oz)', swap: 'Inverter direção', now: 'Convertendo', hint: 'Edite o valor De: o valor Para atualiza-se instantaneamente.' },
  ru: { title: 'Конвертер грузиков для колёс', source: 'Из', result: 'В', grams: 'Граммы (г)', ounces: 'Унции (oz)', swap: 'Поменять направление', now: 'Преобразование', hint: 'Измените значение «Из» — значение «В» обновится мгновенно.' },
  zh: { title: '车轮平衡块换算器', source: '从', result: '到', grams: '克 (g)', ounces: '盎司 (oz)', swap: '交换方向', now: '正在换算', hint: '编辑“从”的数值，“到”的数值会即时更新。' },
  vi: { title: 'Bộ chuyển đổi đối trọng bánh xe', source: 'Từ', result: 'Đến', grams: 'Gam (g)', ounces: 'Ounce (oz)', swap: 'Đổi chiều', now: 'Đang quy đổi', hint: 'Sửa giá trị Từ: giá trị Đến cập nhật ngay lập tức.' },
  th: { title: 'ตัวแปลงน้ำหนักถ่วงล้อ', source: 'จาก', result: 'เป็น', grams: 'กรัม (ก.)', ounces: 'ออนซ์ (ออนซ์)', swap: 'สลับทิศทาง', now: 'กำลังแปลง', hint: 'แก้ค่า "จาก": ค่า "เป็น" จะอัปเดตทันที' },
  id: { title: 'Konverter pemberat roda', source: 'Dari', result: 'Ke', grams: 'Gram (g)', ounces: 'Ons (oz)', swap: 'Tukar arah', now: 'Mengonversi', hint: 'Ubah nilai Dari: nilai Ke langsung diperbarui.' },
  ms: { title: 'Penukar pemberat roda', source: 'Daripada', result: 'Kepada', grams: 'Gram (g)', ounces: 'Auns (oz)', swap: 'Tukar arah', now: 'Menukar', hint: 'Sunting nilai Daripada: nilai Kepada dikemas kini serta-merta.' },
}

const { locale, dir } = useI18n()
const input = ref('')
const gramSource = ref(true)

const labels = computed(() => LABELS[locale.value] || LABELS.en)
const isRtl = computed(() => dir.value === 'rtl')

const sourceUnit = computed(() => (gramSource.value ? 'g' : 'oz'))
const resultUnit = computed(() => (gramSource.value ? 'oz' : 'g'))
const sourceLabel = computed(() => (gramSource.value ? labels.grams : labels.ounces))
const resultLabel = computed(() => (gramSource.value ? labels.ounces : labels.grams))

// The direction banner: "克 (g) → 盎司 (oz)"
const direction = computed(() => {
  const L = labels.value
  const arrow = isRtl.value ? '←' : '→'
  return gramSource.value ? `${L.grams} ${arrow} ${L.ounces}` : `${L.ounces} ${arrow} ${L.grams}`
})

const result = computed(() => {
  const v = parseFloat(input.value)
  if (isNaN(v)) return ''
  return gramSource.value
    ? (v / GRAMS_PER_OZ).toFixed(2)
    : (v * GRAMS_PER_OZ).toFixed(2)
})

function swap() {
  const v = parseFloat(input.value)
  if (!isNaN(v)) {
    input.value = gramSource.value
      ? (v / GRAMS_PER_OZ).toFixed(2)
      : (v * GRAMS_PER_OZ).toFixed(2)
  }
  gramSource.value = !gramSource.value
}
</script>

<template>
  <div :dir="dir" class="my-8 rounded-xl border border-orange-100 bg-gradient-to-br from-orange-50 to-white p-6 shadow-sm">
    <h3 class="text-lg font-bold text-[#1A1A2E] mb-1">{{ labels.title }}</h3>

    <!-- Clear direction banner -->
    <div class="inline-flex items-center gap-2 rounded-lg bg-[#1A1A2E] text-white px-4 py-2 mb-5">
      <span class="text-xs font-semibold uppercase tracking-wide opacity-70">{{ labels.now }}</span>
      <span class="text-sm font-bold">{{ direction }}</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch relative">
      <!-- From: source (editable) -->
      <label class="block border-2 border-[#FF6B00] rounded-lg overflow-hidden">
        <span class="block bg-orange-50 px-4 py-1.5 text-xs font-bold text-[#FF6B00] uppercase tracking-wide">{{ sourceLabel }} · {{ labels.source }}</span>
        <div class="relative">
          <input
            v-model="input"
            type="number"
            step="any"
            min="0"
            inputmode="decimal"
            :placeholder="sourceUnit"
            class="w-full px-4 py-3 pr-12 bg-white focus:outline-none focus:ring-2 focus:ring-orange-100 text-right text-lg font-semibold text-[#1A1A2E]"
          >
          <span class="absolute right-4 top-1/2 -translate-y-1/2 text-base font-semibold text-[#FF6B00] pointer-events-none">{{ sourceUnit }}</span>
        </div>
      </label>

      <!-- To: result (read-only) -->
      <div class="block border-2 border-gray-200 rounded-lg overflow-hidden">
        <span class="block bg-gray-50 px-4 py-1.5 text-xs font-bold text-gray-500 uppercase tracking-wide">{{ resultLabel }} · {{ labels.result }}</span>
        <div class="w-full px-4 py-3 bg-white text-right text-lg font-semibold text-[#1A1A2E] whitespace-nowrap overflow-x-auto min-h-[54px]">
          <template v-if="result">{{ result }} {{ resultUnit }}</template>
          <span v-else class="text-gray-300 font-normal text-base">{{ resultLabel }}</span>
        </div>
      </div>

      <!-- Swap button (floats between the two boxes) -->
      <button
        type="button"
        :aria-label="labels.swap"
        :title="labels.swap"
        class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 shrink-0 w-11 h-11 rounded-full flex items-center justify-center bg-[#1A1A2E] text-white hover:bg-[#FF6B00] transition shadow-md"
        @click="swap"
      >
        <svg :class="isRtl ? 'rotate-180' : ''" class="w-5 h-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7l4-4 4 4M12 3v14M4 13l4 4 4-4"/></svg>
      </button>
    </div>

    <p class="mt-4 text-sm text-gray-500">{{ labels.hint }}</p>
  </div>
</template>
