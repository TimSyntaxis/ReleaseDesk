<script setup>
import { nextTick, ref } from 'vue'

const screens = [
  { id: 'list', label: 'Список' },
  { id: 'new', label: 'Создать' },
  { id: 'login', label: 'Вход' },
]

const stores = {
  1: 'Google Play',
  2: 'App Store',
  3: 'RuStore',
  4: 'AppGallery',
}

const statusLabels = {
  New: 'Новая',
  InProgress: 'Публикуется',
  Closed: 'Опубликовано',
  Cancelled: 'Отменена',
}

const items = [
  { id: 18, number: 'REL-2026-0018', title: 'Курьер 2.8.0 — новый экран доставки', storeId: 2, status: 'New' },
  { id: 17, number: 'REL-2026-0017', title: 'Мобильный банк 3.4.1 — обновление', storeId: 1, status: 'InProgress' },
  { id: 16, number: 'REL-2026-0016', title: 'Каталог 1.6.2 — фильтры поиска', storeId: 3, status: 'Closed' },
  { id: 15, number: 'REL-2026-0015', title: 'Городской транспорт 2.1.0 — карта маршрутов', storeId: 4, status: 'Cancelled' },
]

const screen = ref('list')
const titleInput = ref(null)
const submitted = ref(false)

async function selectScreen(id) {
  if (screen.value === id) return

  screen.value = id
  submitted.value = false

  if (id === 'new') {
    await nextTick()
    titleInput.value?.focus()
  }
}
</script>

<template>
  <header class="site-header">
    <div class="shell header-inner">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">R</span>
        ReleaseDesk
      </div>

      <nav class="navigation" aria-label="Основная навигация">
        <button
          v-for="entry in screens"
          :key="entry.id"
          type="button"
          :aria-current="screen === entry.id ? 'page' : undefined"
          @click="selectScreen(entry.id)"
        >
          {{ entry.label }}
        </button>
      </nav>
    </div>
  </header>

  <main class="shell workspace">
    <section v-if="screen === 'list'" aria-labelledby="list-heading">
      <div class="page-heading list-heading">
        <h1 id="list-heading">Заявки на публикацию</h1>
        <button class="button primary" type="button" @click="selectScreen('new')">
          <span class="plus" aria-hidden="true">+</span> Новая заявка
        </button>
      </div>

      <div class="panel table-panel" role="region" aria-labelledby="list-heading" tabindex="0">
        <table aria-labelledby="list-heading">
          <thead>
            <tr>
              <th scope="col">Номер</th>
              <th scope="col">Заголовок</th>
              <th scope="col">Магазин</th>
              <th scope="col">Статус</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in items" :key="item.id">
              <th scope="row" class="request-number">{{ item.number }}</th>
              <td>{{ item.title }}</td>
              <td>
                <span class="store-name">{{ stores[item.storeId] }}</span>
                <span class="store-id">ID {{ item.storeId }}</span>
              </td>
              <td><span class="status" :class="`status-${item.status}`">{{ statusLabels[item.status] }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section v-else-if="screen === 'new'" class="form-screen" aria-labelledby="create-heading">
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
          <button class="button secondary" type="button" @click="selectScreen('list')">К списку</button>
        </div>
        <p v-if="submitted" class="form-notice" role="status">Форма работает в демонстрационном режиме.</p>
      </form>
    </section>

    <section v-else class="form-screen login-screen" aria-labelledby="login-heading">
      <div class="page-heading">
        <h1 id="login-heading">Вход</h1>
      </div>

      <form class="panel form-panel" @submit.prevent="submitted = true">
        <div class="field">
          <label for="login">Логин</label>
          <input id="login" name="login" autocomplete="username" />
        </div>

        <div class="field">
          <label for="password">Пароль</label>
          <input id="password" name="password" type="password" autocomplete="current-password" />
        </div>

        <div class="form-actions">
          <button class="button primary" type="submit">Войти</button>
        </div>
        <p v-if="submitted" class="form-notice" role="status">Форма работает в демонстрационном режиме.</p>
      </form>
    </section>
  </main>
</template>
