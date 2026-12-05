
<template>
  <div class="auth-page">
    <div class="auth-card">
      <h1>Vue Admin Panel</h1>
      <slot name="header"></slot>

      <div class="auth-content">
        <slot></slot>
      </div>

      <slot name="footer"></slot>
    </div>
  </div>
</template>
