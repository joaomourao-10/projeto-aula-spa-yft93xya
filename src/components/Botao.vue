<script setup lang="ts">
import { ref } from 'vue';

const mostrar = ref(false);
function resetar() {
  mostrar.value = false;
}

defineProps<{
  mensagem: string;
}>();
</script>

<template>
  <div class="container py-4">
    <h1 class="mb-3">Exemplo v-if / v-else + Bootstrap</h1>

    <div class="d-flex gap-2 mb-3">
      <button class="btn btn-primary" @click="mostrar = !mostrar">
        {{ mostrar ? 'Ocultar' : 'Mostrar' }} mensagem
      </button>
      <button class="btn btn-outline-secondary" @click="resetar">
        Resetar
      </button>
    </div>

    <div v-if="mostrar" class="alert alert-success" role="alert">
      Mensagem visível: {{ mensagem }}
    </div>
    <div v-else class="alert alert-warning" role="alert">
      Mensagem oculta. Clique no botão para exibir.
    </div>
  </div>
</template>
