<script setup lang="ts">
const lista = [
  {
    id: 1,
    nome: 'Ana Souza',
    pais: 'Brasil',
    palestra: 'Soluções Climáticas Amazônicas',
  },
  {
    id: 2,
    nome: 'Carlos Mendes',
    pais: 'Portugal',
    palestra: 'Tecnologia Verde e Sustentabilidade',
  },
  {
    id: 3,
    nome: 'Sara Johnson',
    pais: 'Estados Unidos',
    palestra: 'Políticas Internacionais para o Clima',
  },
  {
    id: 4,
    nome: 'Luis Fernández',
    pais: 'México',
    palestra: 'Gestão Ambiental em Cidades Inteligentes',
  },
];
</script>

<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title mb-3">Lista de Participantes</h5>

      <!-- Percorrendo a lista recebida via props -->
      <ul class="list-group">
        <li
          v-for="p in lista"
          :key="p.id"
          class="list-group-item d-flex justify-content-between align-items-center"
        >
          <div>
            <strong>{{ p.nome }}</strong>
            <span class="text-muted"> ({{ p.pais }})</span>
            <p class="mb-0 small">{{ p.palestra }}</p>
          </div>

          <!-- Badge visual -->
          <span class="badge bg-success">✔</span>
        </li>
      </ul>

      <p v-if="!lista || lista.length === 0" class="text-muted mt-3">
        Nenhum participante cadastrado ainda.
      </p>
    </div>
  </div>
</template>
