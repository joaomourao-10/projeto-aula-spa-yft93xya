<script setup lang="ts">
import { ref } from 'vue';

// recebe apenas o título via props
const props = defineProps<{
  titulo: string;
}>();

// lista reativa de eventos
const eventos = ref<Evento[]>([
  {
    titulo: 'Abertura Oficial',
    horario: '09:00',
    local: 'Auditório Principal',
  },
  { titulo: 'Painel Amazônia', horario: '10:30', local: 'Sala Verde' },
]);

// campos do novo evento
const novoTitulo = ref('');
const novoHorario = ref('');
const novoLocal = ref('');

// adiciona um novo evento
function adicionarEvento() {
  if (
    !novoTitulo.value.trim() ||
    !novoHorario.value.trim() ||
    !novoLocal.value.trim()
  ) {
    alert('Preencha todos os campos antes de adicionar!');
    return;
  }

  const novoEvento = {};
  novoEvento.titulo = novoTitulo.value;
  novoEvento.horario = novoHorario.value;
  novoEvento.local = novoLocal.value;

  eventos.value.push(novoEvento);
  novoTitulo.value = '';
  novoHorario.value = '';
  novoLocal.value = '';
}

// remove um evento
function removerEvento(titulo) {
  eventos.value = eventos.value.filter((e) => e.titulo !== titulo);
}
</script>

<template>
  <div class="card shadow-sm">
    <div class="card-body">
      <h5 class="card-title mb-3">{{ titulo }}</h5>

      <!-- Formulário de inclusão -->
      <div class="row g-2 mb-3">
        <div class="col-md-4">
          <input
            v-model="novoTitulo"
            type="text"
            class="form-control"
            placeholder="Título do evento"
          />
        </div>
        <div class="col-md-3">
          <input
            v-model="novoHorario"
            type="text"
            class="form-control"
            placeholder="Horário"
          />
        </div>
        <div class="col-md-3">
          <input
            v-model="novoLocal"
            type="text"
            class="form-control"
            placeholder="Local"
          />
        </div>
        <div class="col-md-2 d-grid">
          <button class="btn btn-success" @click="adicionarEvento">
            Adicionar
          </button>
        </div>
      </div>

      <!-- Tabela de eventos -->
      <div class="table-responsive">
        <table class="table table-striped">
          <thead>
            <tr>
              <th>#</th>
              <th>Título</th>
              <th>Horário</th>
              <th>Local</th>
              <th style="width: 100px">Ações</th>
            </tr>
          </thead>

          <tbody>
            <tr v-for="(evento, index) in eventos" :key="index">
              <td>{{ index }}</td>
              <td>{{ evento.titulo }}</td>
              <td>{{ evento.horario }}</td>
              <td>{{ evento.local }}</td>
              <td>
                <button
                  class="btn btn-sm btn-danger"
                  @click="removerEvento(evento.titulo)"
                >
                  Excluir
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p v-if="eventos.length === 0" class="text-muted">
        Nenhum evento cadastrado.
      </p>
    </div>
  </div>
</template>
