
<template>
  <main class="about-page">
    <section class="about-hero">
      <span>ABOUT US</span>
      <h1>Ми розповідаємо про <span>важливе</span></h1>
      <p>
        NEWSHUB — інформаційний простір для тих, хто хоче
        розуміти сучасний світ.
      </p>
    </section>

    <section class="about-content">
      <h2>Наша місія</h2>
      <p>
        Ми прагнемо зробити актуальну інформацію доступною та зрозумілою.
        На нашому сайті можна знайти новини про технології, науку,
        суспільство та події у світі.
      </p>

      <h2>Наші принципи</h2>

      <div class="principles">
        <div class="principle-card">
          <h3>Актуальність</h3>
          <p>Зосереджуємося на важливих подіях сучасності.</p>
        </div>

        <div class="principle-card">
          <h3>Доступність</h3>
          <p>Подаємо інформацію простою та зрозумілою мовою.</p>
        </div>

        <div class="principle-card">
          <h3>Розвиток</h3>
          <p>Цікавимося новими технологіями та відкриттями.</p>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.about-page {
  width: min(1000px, 86%);
  min-height: 70vh;
  margin: 0 auto;
  padding: 65px 0 90px;
}

.about-hero {
  padding: 60px 30px;
  border-radius: 18px;
  background: var(--card-color);
  text-align: center;
}

.about-hero > span {
  color: var(--accent-color);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 3px;
}

.about-hero h1 {
  margin: 20px 0;
  color: var(--text-color);
  font-size: clamp(32px, 5vw, 48px);
}

.about-hero h1 span {
  color: var(--accent-color);
}

.about-hero p,
.about-content > p {
  color: var(--muted-color);
  line-height: 1.8;
}

.about-content {
  margin-top: 55px;
}

.about-content h2 {
  margin-bottom: 18px;
  color: var(--text-color);
}

.about-content > p {
  margin-bottom: 35px;
}

.principles {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.principle-card {
  padding: 25px;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background: var(--card-color);
}

.principle-card h3 {
  margin-bottom: 12px;
  color: var(--accent-color);
}

.principle-card p {
  color: var(--muted-color);
  font-size: 14px;
  line-height: 1.6;
}

@media (max-width: 650px) {
  .principles {
    grid-template-columns: 1fr;
  }
}
</style>
