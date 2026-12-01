<template>
  <header class="site-header">
    <div class="shell header-inner">
      <div class="brand">
        <span class="brand-mark" aria-hidden="true">R</span>
        ReleaseDesk
      </div>

      <nav class="navigation" aria-label="Основная навигация">
        <RouterLink to="/">Список</RouterLink>
        <RouterLink to="/new">Создать</RouterLink>
        <RouterLink to="/login">Вход</RouterLink>
      </nav>
    </div>
  </header>

  <main class="shell workspace">
    <RouterView />
  </main>
</template>
