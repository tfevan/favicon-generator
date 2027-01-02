<script setup lang="ts">
const faqs = [
  {
    question: 'Which favicon files do I get?',
    answer:
      'A multi-size favicon.ico (16, 32 and 48px), PNG favicons, a 180px Apple Touch Icon, 192px and 512px Android icons and a site.webmanifest.',
  },
  {
    question: 'Is my image uploaded to a server?',
    answer:
      'No. Every icon is drawn with the Canvas API on your own device, so your image never leaves the browser.',
  },
  {
    question: 'What image should I use?',
    answer:
      'A square SVG or PNG of at least 512 × 512 pixels with a simple shape stays readable at 16px.',
  },
]
</script>

<template>
  <section class="mx-auto mt-16 max-w-2xl" aria-labelledby="faq-title">
    <h2 id="faq-title" class="text-center text-2xl font-black tracking-tight">
      Frequently asked questions
    </h2>
    <div class="mt-6 space-y-3">
      <details v-for="faq in faqs" :key="faq.question" class="card group">
        <summary class="cursor-pointer font-semibold">{{ faq.question }}</summary>
        <p class="mt-3 text-stone-600 dark:text-stone-400">{{ faq.answer }}</p>
      </details>
    </div>
  </section>
</template>
