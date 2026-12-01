<script setup>
import { stores } from '../stores.js'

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
</template>
