<script setup>
import { ref } from 'vue'

const submitted = ref(false)
</script>

<template>
  <section class="form-screen login-screen" aria-labelledby="login-heading">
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
</template>
