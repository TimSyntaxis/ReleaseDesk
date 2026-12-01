<script setup>
import { onMounted, ref } from 'vue'
import { stores } from '../stores.js'

const titleInput = ref(null)
const submitted = ref(false)

onMounted(() => titleInput.value?.focus())
</script>

<template>
  <section class="form-screen" aria-labelledby="create-heading">
    <div class="page-heading">
      <h1 id="create-heading">Новая заявка</h1>
    </div>

    <form class="panel form-panel" @submit.prevent="submitted = true">
      <div class="field">
        <label for="title">Заголовок</label>
        <input id="title" ref="titleInput" name="title" aria-describedby="title-hint" />
        <small id="title-hint">От 5 до 80 символов</small>
      </div>

      <div class="field">
        <label for="storeId">Магазин приложений</label>
        <select id="storeId" name="storeId">
          <option value="" disabled selected>Выберите магазин</option>
          <option v-for="(name, id) in stores" :key="id" :value="id">{{ name }}</option>
        </select>
      </div>

      <div class="field">
        <label for="description">Описание</label>
        <textarea id="description" name="description" rows="4" aria-describedby="description-hint"></textarea>
        <small id="description-hint">Изменения в версии, ссылка на сборку и дата выхода. От 10 до 500 символов.</small>
      </div>

      <div class="form-actions">
        <button class="button primary" type="submit">Создать</button>
        <RouterLink class="button secondary" to="/">К списку</RouterLink>
      </div>
      <p v-if="submitted" class="form-notice" role="status">Форма работает в демонстрационном режиме.</p>
    </form>
  </section>
</template>
