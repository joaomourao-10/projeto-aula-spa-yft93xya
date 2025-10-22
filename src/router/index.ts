import { createRouter, createWebHistory } from 'vue-router';

import Home from '../views/Inicio.vue';
import Evento from '../views/Eventos.vue';
import Sobre from '../views/Sobre.vue';
import LikeDeslike from '../components/LikeDeslike.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/Home', component: Evento },
  { path: '/eventos', component: Evento },
  { path: '/Sobre', component: Sobre },
  { path: '/Like', component: LikeDeslike },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
