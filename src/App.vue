<script setup lang="ts"></script>

<template>
  <div class="app-shell">
    <div class="page-content">
      <RouterView />
    </div>

    <nav class="bottom-nav" aria-label="Quick access">
      <RouterLink class="nav-btn" to="/" aria-label="Home">
        <span aria-hidden="true">🏠</span>
        <span class="nav-label">Home</span>
      </RouterLink>

      <RouterLink
        class="nav-btn nav-btn--emergency"
        to="/category/emergency"
        aria-label="Emergency phrases"
      >
        <span aria-hidden="true">🆘</span>
        <span class="nav-label">Emergency</span>
      </RouterLink>

      <RouterLink
        class="nav-btn nav-btn--communication"
        to="/category/communication"
        aria-label="Communication"
      >
        <span aria-hidden="true">💬</span>
        <span class="nav-label">Help</span>
      </RouterLink>

      <RouterLink class="nav-btn" to="/settings" aria-label="Settings">
        <span aria-hidden="true">⚙️</span>
        <span class="nav-label">Settings</span>
      </RouterLink>
    </nav>
  </div>
</template>

<style>
/* Global reset / base */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8f9fa;
  color: #111;
  /* Prevent tap highlight on mobile */
  -webkit-tap-highlight-color: transparent;
}
</style>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
}

.page-content {
  flex: 1;
  overflow-y: auto;
  /* Leave room for fixed bottom nav */
  padding-bottom: 5rem;
}

/* ── Bottom navigation ── */
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  background: #fff;
  border-top: 1px solid #ddd;
  box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.08);
  /* Safe area for notched phones */
  padding-bottom: env(safe-area-inset-bottom);
  z-index: 100;
}

.nav-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.2rem;
  padding: 0.6rem 0.5rem;
  font-size: 1.75rem;
  background: none;
  border: none;
  cursor: pointer;
  touch-action: manipulation;
}

.nav-btn:active {
  background: #f0f0f0;
}

.nav-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #555;
}

.nav-btn--emergency {
  background: #fff0f0;
}

.nav-btn--emergency:active {
  background: #fcd5d5;
}

.nav-btn--emergency .nav-label {
  color: #c62828;
}

.nav-btn--communication {
  background: #f0f4ff;
}

.nav-btn--communication .nav-label {
  color: #1a56a0;
}
</style>
