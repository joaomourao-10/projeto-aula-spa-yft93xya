<script setup lang="ts">
import { ref, computed } from 'vue';

const counter = ref(0);

const lastAction = ref<'like' | 'dislike' | null>(null);

function like() {
  counter.value++;
  lastAction.value = 'like';
}

function dislike() {
  counter.value--;
  lastAction.value = 'dislike';
}

const feedbackMessage = computed(() => {
  if (counter.value > 0) {
    return `Total de Curtidas: ${counter.value}. Ótimo!`;
  } else if (counter.value < 0) {
    return `Total de Não Curtidas: ${Math.abs(
      counter.value
    )}. Precisa melhorar.`;
  } else {
    return 'Neutro. Clique para começar a interagir.';
  }
});
</script>

<template>
  <div class="card" style="width: 18rem; margin: 20px auto">
    <div class="card-body text-center">
      <h5 class="card-title">Sistema de Curtidas</h5>

      <p class="card-text">
        {{ feedbackMessage }}
      </p>

      <div class="d-flex justify-content-center gap-2">
        <button @click="like" class="btn btn-success">👍 Curtir</button>

        <button @click="dislike" class="btn btn-danger">👎 Não Curtir</button>
      </div>
    </div>
  </div>
</template>
