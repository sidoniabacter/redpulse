<template>
  <main class="landing-page">
    <header class="site-header">
      <a class="brand" href="./" aria-label="RedPulse home">
        <span class="brand-mark" aria-hidden="true">
          <i class="bi bi-heart-pulse-fill"></i>
        </span>
        <span>RedPulse</span>
      </a>
      <a class="admin-link" href="admin-login.html">
        <i class="bi bi-shield-lock" aria-hidden="true"></i>
        Admin sign in
      </a>
    </header>

    <section class="landing-content" aria-labelledby="landing-title">
      <p class="eyebrow">Give blood. Give life.</p>
      <h1 id="landing-title">Every drop can make a difference.</h1>
      <p class="landing-intro">
        Choose how you would like to connect with the RedPulse community.
      </p>

      <nav class="role-grid" aria-label="Choose how to sign in">
        <a class="role-card" href="login.html?role=donator">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-heart-pulse"></i>
          </span>
          <span class="role-title">Donor</span>
          <span class="role-description">
            Help patients by giving blood when you can.
          </span>
          <span class="role-action">
            Continue as a donor
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>

        <a class="role-card" href="login.html?role=pacient">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-person-heart"></i>
          </span>
          <span class="role-title">Patient</span>
          <span class="role-description">
            Find support from generous blood donors.
          </span>
          <span class="role-action">
            Continue as a patient
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>

        <a class="role-card" href="login.html?role=apartinator">
          <span class="role-icon" aria-hidden="true">
            <i class="bi bi-people"></i>
          </span>
          <span class="role-title">Relative</span>
          <span class="role-description">
            Support a patient and help coordinate their request.
          </span>
          <span class="role-action">
            Continue as a relative
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          </span>
        </a>
      </nav>
    </section>

    <footer class="site-footer">
      <span>RedPulse · Making every donation count</span>
      <span>Together, we can help save lives.</span>
    </footer>
  </main>
</template>
