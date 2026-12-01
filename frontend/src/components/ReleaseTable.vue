<script setup>
import { stores } from '../stores.js'

defineProps({
  items: { type: Array, required: true },
})

const statusLabels = {
  New: 'Новая',
  InProgress: 'Публикуется',
  Closed: 'Опубликовано',
  Cancelled: 'Отменена',
}
</script>

<template>
  <table>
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
</template>
