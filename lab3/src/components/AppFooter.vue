
<template>
  <footer class="footer">
    <div>
      <RouterLink to="/" class="footer-logo">
        NEWS<span>HUB</span>
      </RouterLink>
      <p>Актуальні новини про світ, технології та науку.</p>
    </div>

    <nav>
      <RouterLink to="/">Home</RouterLink>
      <RouterLink to="/about">About</RouterLink>
    </nav>

    <p class="copyright">
      © 2026 NEWSHUB. All rights reserved.
    </p>
  </footer>
</template>

<style scoped>
.footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 25px;
  padding: 35px 7%;
  border-top: 1px solid var(--border-color);
  color: var(--muted-color);
}

.footer-logo {
  color: var(--text-color);
  font-size: 20px;
  font-weight: 800;
  text-decoration: none;
}

.footer-logo span {
  color: var(--accent-color);
}

.footer p {
  font-size: 13px;
}

.footer nav {
  display: flex;
  gap: 20px;
}

.footer nav a {
  color: var(--text-color);
  text-decoration: none;
}

.footer nav a:hover {
  color: var(--accent-color);
}

.copyright {
  text-align: right;
}
</style>
