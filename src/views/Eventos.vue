<template>
  <div class="container mt-4">
    <h1 class="mb-4">Nossos Eventos</h1>
    <div v-if="eventos.length === 0" class="alert alert-info" role="alert">
      Nenhum evento disponível no momento.
    </div>
    <div v-else class="row">
      <div class="col-md-4 mb-4" v-for="evento in eventos" :key="evento.id">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">{{ evento.titulo }}</h5>
            <p class="card-text"><strong>Data:</strong> {{ evento.data }}</p>
            <p class="card-text"><strong>Local:</strong> {{ evento.local }}</p>
            <p class="card-text">{{ evento.descricao }}</p>
            <button @click="participar(evento.id)" class="btn btn-success">
              Participar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const eventos = ref([
  {
    id: 1,
    titulo: 'Conferência de Tecnologia',
    data: '25/11/2025',
    local: 'Unama',
    descricao:
      'Uma conferência imperdível sobre as últimas tendências em tecnologia.',
  },
  {
    id: 2,
    titulo: 'Workshop de Programação Vue.js',
    data: '10/12/2025',
    local: 'Online',
    descricao: 'Aprenda a construir aplicações Vue.js interativas do zero.',
  },
  {
    id: 3,
    titulo: 'COP-30',
    data: '06/11/2025',
    local: 'Parque da Cidade',
    descricao:
      'Explore as inovações mais recentes em diversas áreas eveja o evento de decisão sobre o clima global!.',
  },
]);

const participar = (id) => {
  alert(`Você se inscreveu no evento ${id}`);
};
</script>

<style scoped></style>
