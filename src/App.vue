<template>
  <header>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">Portal de Eventos</a>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">
            <li class="nav-item">
              <router-link to="/" class="nav-link" active-class="active"
                >Início</router-link
              >
            </li>
            <li class="nav-item">
              <router-link to="/eventos" class="nav-link" active-class="active"
                >Eventos</router-link
              >
            </li>
            <li class="nav-item">
              <router-link to="/sobre" class="nav-link" active-class="active"
                >Sobre</router-link
              >
            </li>
            <li class="nav-item">
              <router-link to="/Like" class="nav-link" active-class="active"
                >Feedback</router-link
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>
  </header>

  <main>
    <router-view />
  </main>
</template>

<script setup></script>

<style>
/* Estilos globais, se houver */
</style>
