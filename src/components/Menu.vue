<script setup lang="ts">
defineProps<{
  titulo: string;
  links: Array;
}>();
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom mb-4">
    <div class="container">
      <!-- Marca / título do site -->
      <a class="navbar-brand fw-bold" href="#">{{ titulo }}</a>

      <!-- Botão colapsável (mobile) -->
      <button
        class="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarConteudo"
        aria-controls="navbarConteudo"
        aria-expanded="false"
        aria-label="Toggle navigation"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <!-- Links de navegação -->
      <div class="collapse navbar-collapse" id="navbarConteudo">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li v-for="(link, i) in links" :key="i" class="nav-item">
            <a
              class="nav-link"
              :href="link.url"
              :class="{ active: link.ativo }"
            >
              {{ link.nome }}
            </a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>
