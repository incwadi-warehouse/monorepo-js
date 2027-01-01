<script setup>
import { onMounted } from 'vue'
import { useUpdate } from '@/composables/useUpdate.js'

const { news, fetchNews } = useUpdate()

const formatDate = (iso) => {
  return new Date(iso).toLocaleDateString()
}

onMounted(() => fetchNews())
</script>

<template>
  <BContainer size="l" v-if="news.length > 0">
    <h2>{{ $t('updates') }}</h2>
    <article v-for="(item, index) in news" :key="index" class="update">
      <h3>
        <a :href="item.link">{{ item.title }}</a>
      </h3>
      <p>
        <time :datetime="item.published">{{ formatDate(item.published) }}</time>
        {{ ' ' }}{{ item.description }}{{ ' ' }}
        <a :href="item.link">{{ $t('more') }}</a>
      </p>
    </article>
  </BContainer>
</template>
