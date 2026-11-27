<script setup>
import { ref, nextTick } from 'vue'
import { t } from '../i18n'
import { trackEvent } from '../composables/useConversion'
import { buildWecomPayload } from '../lib/wecom'

const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '/api/inquiry'

const open = ref(false)
const page = ref('home') // home, chat, offline, sent
const sending = ref(false)
const error = ref('')
const emailRef = ref(null)
const message = ref('')
const email = ref('')
const messages = ref([])

function toggle() {
  open.value = !open.value
  if (open.value) trackEvent('chat_open')
}

function showChat() {
  page.value = 'chat'
  trackEvent('chat_conversation_open')
}

function sendMessage() {
  const text = message.value.trim()
  if (!text) return
  messages.value.push(text)
  message.value = ''
  error.value = ''
  page.value = 'offline'
  trackEvent('chat_unavailable_shown')
  nextTick(() => emailRef.value?.focus())
}

async function submitEmail() {
  if (sending.value) return
  const value = email.value.trim()
  if (!value) {
    error.value = t('chat.emailRequired')
    trackEvent('chat_send_blocked')
    emailRef.value?.focus()
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error.value = t('chat.emailInvalid')
    emailRef.value?.focus()
    return
  }

  sending.value = true
  error.value = ''
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildWecomPayload({
        type: 'chat',
        name: '',
        email: value,
        mobile: '',
        message: messages.value.join('\n'),
      })),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data.errcode === 0) {
      page.value = 'sent'
      trackEvent('chat_send')
      trackEvent('generate_lead', { form: 'live_chat' })
    } else {
      error.value = t('chat.errorGeneric')
    }
  } catch {
    error.value = t('chat.errorNetwork')
  } finally {
    sending.value = false
  }
}

function backToHome() {
  page.value = 'home'
  error.value = ''
}

function backToChat() {
  page.value = 'chat'
  error.value = ''
}
</script>

<template>
  <div class="fixed bottom-5 left-4 md:left-6 z-[1000] flex flex-col items-start gap-3">
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-4 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-4 scale-95"
    >
      <section v-if="open"
        class="chat-panel relative flex w-[calc(100vw-2rem)] max-w-[390px] flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        role="dialog" aria-label="Century Auto Parts chat">

        <!-- Welcome tab, matching the reference chat landing screen -->
        <template v-if="page === 'home'">
          <div class="relative flex min-h-0 flex-[1.2] flex-col bg-[#1A1A2E] px-5 pb-7 pt-6 text-white sm:px-6">
            <div class="flex items-center justify-between">
              <div class="flex h-12 w-12 items-center justify-center rounded-full bg-white text-3xl" aria-hidden="true">👤</div>
              <button type="button" @click="open = false" :aria-label="t('chat.closeLabel')"
                class="flex h-9 w-8 items-center justify-center text-2xl leading-none text-white/90 hover:text-white">⋮</button>
            </div>
            <div class="mt-auto">
              <h2 class="text-3xl font-bold tracking-tight sm:text-4xl">Hi there 👋</h2>
              <p class="mt-3 max-w-[330px] text-lg leading-snug sm:text-xl">{{ t('chat.greeting') }}</p>
            </div>
          </div>

          <div class="relative z-[1] -mt-7 flex flex-col rounded-t-3xl bg-white px-5 pt-5 sm:px-6">
            <button type="button" @click="showChat"
              class="flex min-h-[88px] items-center justify-between gap-4 rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-left transition hover:border-[#FF6B00] hover:shadow-md">
              <span>
                <span class="block text-lg font-semibold text-slate-900">{{ t('common.chatWithUs') }}</span>
                <span class="mt-1 block text-sm leading-snug text-slate-500">{{ t('chat.subtitle') }}</span>
              </span>
              <svg class="h-7 w-7 shrink-0 text-[#FF6B00]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.85 12.9a1 1 0 0 0 0-1.84L3.4 3.6a.99.99 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91Z"/></svg>
            </button>

            <nav class="mt-4 grid grid-cols-2 border-b border-slate-200" :aria-label="t('chat.title')">
              <button type="button" class="flex flex-col items-center gap-1 py-3 text-sm font-medium text-[#FF6B00]" aria-current="page">
                <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 10.8 12 3l9 7.8v9.7a.5.5 0 0 1-.5.5h-5.8v-6.2H9.3V21H3.5a.5.5 0 0 1-.5-.5z"/></svg>
                {{ t('common.home') }}
              </button>
              <button type="button" @click="showChat" class="flex flex-col items-center gap-1 py-3 text-sm font-medium text-slate-500 hover:text-[#FF6B00]">
                <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v10a1.5 1.5 0 0 1-1.5 1.5H9l-5 3z"/></svg>
                {{ t('chat.title') }}
              </button>
            </nav>
            <p class="py-3 text-center text-[11px] font-semibold tracking-wide text-slate-400">POWERED BY CENTURY AUTO PARTS</p>
          </div>
        </template>

        <!-- Chat conversation screen -->
        <template v-else>
          <header class="z-[1] flex shrink-0 items-center gap-3 border-b border-slate-100 bg-white px-4 py-3">
            <button type="button" @click="backToHome" :aria-label="t('common.home')" class="flex h-8 w-8 items-center justify-center text-slate-500 hover:text-slate-900">
              <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="m15 18-6-6 6-6"/></svg>
            </button>
            <div class="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-2xl" aria-hidden="true">👤</div>
            <h2 class="flex-1 text-lg font-semibold text-slate-900">Hi there 👋</h2>
            <button type="button" :aria-label="t('chat.closeLabel')" class="flex h-8 w-8 items-center justify-center text-2xl leading-none text-slate-500" @click="open = false">⋮</button>
          </header>

          <div class="relative flex min-h-0 flex-1 flex-col overflow-y-auto bg-white px-4 py-4">
            <div class="mt-auto flex flex-col gap-2">
              <p v-for="(item, index) in messages" :key="index" class="max-w-[85%] self-end rounded-2xl rounded-tr-md bg-[#e9efff] px-4 py-2.5 text-sm text-slate-900">
                {{ item }}
              </p>
            </div>
          </div>

          <form v-if="page === 'chat'" class="shrink-0 border-t border-slate-200 bg-white px-4 pb-3 pt-2" @submit.prevent="sendMessage">
            <div class="flex items-end gap-2">
              <textarea v-model="message" rows="1" @keydown.enter.exact.prevent="sendMessage"
                :placeholder="t('chat.messagePh')"
                class="max-h-28 min-h-12 flex-1 resize-y border-0 px-1 py-3 text-base text-slate-900 outline-none placeholder:text-slate-500 focus:ring-0"
                :aria-label="t('chat.message')"></textarea>
              <button type="submit" :disabled="!message.trim()" :aria-label="t('chat.send')"
                class="mb-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-[#FF6B00] transition hover:bg-orange-100 disabled:cursor-not-allowed disabled:opacity-40">
                <svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4 20.85 12.9a1 1 0 0 0 0-1.84L3.4 3.6a.99.99 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91Z"/></svg>
              </button>
            </div>
            <div class="flex items-center justify-between pt-2 text-slate-500">
              <button type="button" @click="message += ' 🙂'" :aria-label="t('chat.emojiLabel')" class="text-xl leading-none">☺</button>
              <span class="text-[11px] font-semibold tracking-wide">POWERED BY CENTURY AUTO PARTS</span>
            </div>
          </form>

          <div v-else-if="page === 'sent'" class="shrink-0 border-t border-slate-200 bg-white p-4 text-center text-sm text-green-700">
            {{ t('chat.sent') }}
          </div>
        </template>

        <!-- Offline email prompt overlay, modeled on the reference screenshot -->
        <div v-if="page === 'offline' || page === 'sent'" class="absolute inset-0 z-20 flex items-end bg-black/50 p-3 sm:p-4" role="alertdialog" :aria-label="t('chat.offlineTitle')">
          <div class="max-h-[88%] w-full overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-6">
            <div class="mb-4 flex items-start justify-between">
              <div class="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-3xl" aria-hidden="true">👤</div>
              <button v-if="page === 'offline'" type="button" @click="backToChat" :aria-label="t('chat.closeLabel')" class="p-1 text-2xl leading-none text-slate-500">⌄</button>
            </div>
            <template v-if="page === 'offline'">
              <p class="mb-5 text-xl font-semibold leading-snug text-slate-900 sm:text-[22px]">{{ t('chat.offlineTitle') }}</p>
              <form novalidate @submit.prevent="submitEmail">
                <input ref="emailRef" v-model="email" type="email" autocomplete="email" :placeholder="t('chat.emailPlaceholder')"
                  class="w-full rounded-2xl border-2 px-4 py-3.5 text-base text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#FF6B00]"
                  :class="error ? 'border-red-400' : 'border-slate-900'" :aria-label="t('chat.email')" :aria-required="true" :aria-invalid="Boolean(error)">
                <p v-if="error" class="mt-2 text-sm text-red-600" role="alert">{{ error }}</p>
                <button type="submit" :disabled="sending" class="mt-4 w-full rounded-2xl bg-[#FF6B00] py-3.5 text-lg font-semibold text-white transition hover:bg-[#e85c00] disabled:opacity-60">
                  {{ sending ? t('chat.sending') : t('chat.send') }}
                </button>
              </form>
            </template>
            <p v-else class="text-xl font-semibold leading-snug text-slate-900">{{ t('chat.sent') }}</p>
          </div>
        </div>
      </section>
    </transition>

    <!-- Bottom-left launcher: round icon + "Chat with Our Engineer" pill -->
    <div class="flex items-center gap-2.5">
      <button type="button" @click="toggle" :aria-label="open ? t('chat.closeLabel') : t('chat.openLabel')"
        class="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FF6B00] text-white shadow-xl transition hover:scale-105 hover:bg-[#e85c00]">
        <svg v-if="!open" class="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.9 2 11.7c0 2.6 1.4 4.9 3.6 6.5-.2 1.2-.8 2.4-1.6 3.4-.2.3.1.6.4.5 2-.5 3.7-1.4 4.9-2.3 1 .3 2.1.4 2.7.4 5.5 0 10-3.9 10-8.7S17.5 3 12 3z"/></svg>
        <span v-else class="text-4xl font-light leading-none">×</span>
      </button>
      <button v-if="!open" type="button" @click="toggle"
        class="whitespace-nowrap rounded-full border border-gray-200 bg-white px-5 py-3 text-base font-medium text-[#1A1A2E] shadow-xl transition hover:shadow-2xl">
        {{ t('chat.engineerLabel') }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.chat-panel {
  height: min(680px, calc(100dvh - 116px));
}
</style>
