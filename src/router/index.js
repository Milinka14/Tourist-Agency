import { createRouter, createWebHistory } from 'vue-router'
import Pocetna from '../views/PocetnaStranica.vue'
import Galerija from '../views/GalerijaStranica.vue'
import MojNalog from '../views/MojNalog.vue'
import ONama from '../views/ONama.vue'

import AranzmaniLayout from '../views/AranzmaniLayout.vue'
import AranzmaniEvropa from '../views/AranzmaniEvropa.vue'
import AranzmaniLjeto from '../views/AranzmaniLjeto.vue'
import AranzmaniZima from '../views/AranzmaniZima.vue'
import AranzmanDetalji from '../views/AranzmanStranica.vue'

const routes = [
  { path: '/', name: 'Pocetna', component: Pocetna },
  { path: '/galerija', name: 'Galerija', component: Galerija },
  {
    path: '/aranzmani',
    component: AranzmaniLayout,
    children: [
      { path: 'evropa', name: 'AranzmaniEvropa', component: AranzmaniEvropa },
      { path: 'leto2025', name: 'AranzmaniLjeto', component: AranzmaniLjeto },
      { path: 'zima2025', name: 'AranzmaniZima', component: AranzmaniZima },
      { path: ':id', name: 'AranzmanDetalji', component: AranzmanDetalji, props: true }
    ]
  },
  { path: '/nalog', name: 'MojNalog', component: MojNalog },
  { path: '/onama', name: 'ONama', component: ONama },
]


const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
