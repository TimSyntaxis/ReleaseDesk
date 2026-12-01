import { ref } from 'vue'

export const releases = ref([
  {
    id: 18,
    number: 'REL-2026-0018',
    title: 'Курьер 2.8.0 — новый экран доставки',
    storeId: 2,
    status: 'New',
  },
  {
    id: 17,
    number: 'REL-2026-0017',
    title: 'Мобильный банк 3.4.1 — обновление',
    storeId: 1,
    status: 'InProgress',
  },
  {
    id: 16,
    number: 'REL-2026-0016',
    title: 'Каталог 1.6.2 — фильтры поиска',
    storeId: 3,
    status: 'Closed',
  },
  {
    id: 15,
    number: 'REL-2026-0015',
    title: 'Городской транспорт 2.1.0 — карта маршрутов',
    storeId: 4,
    status: 'Cancelled',
  },
])
