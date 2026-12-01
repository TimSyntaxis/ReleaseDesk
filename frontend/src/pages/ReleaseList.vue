<script setup>
import ReleaseTable from '../components/ReleaseTable.vue'
import { releases } from '../releasesStore.js'
</script>

<template>
  <section aria-labelledby="list-heading">
    <div class="page-heading list-heading">
      <h1 id="list-heading">Заявки на публикацию</h1>
      <RouterLink class="button primary" to="/new">
        <span class="plus" aria-hidden="true">+</span> Новая заявка
      </RouterLink>
    </div>

    <div class="panel table-panel" role="region" aria-labelledby="list-heading" tabindex="0">
      <ReleaseTable :items="releases" aria-labelledby="list-heading" />
    </div>
  </section>
</template>
