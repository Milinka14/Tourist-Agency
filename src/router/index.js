import { createRouter, createWebHistory } from 'vue-router'
import Pocetna from '../views/PocetnaStranica.vue'
import Galerija from '../views/GalerijaStranica.vue'
import MojNalog from '../views/MojNalog.vue'
import ONama from '../views/ONama.vue'
import AranzmaniLayoutENG from '@/views/aranzmani/AranzmaniLayoutENG.vue'
import AranzmaniLayout from '../views/aranzmani/AranzmaniLayout.vue'
import AranzmaniEvropa from '../views/aranzmani/AranzmaniEvropa.vue'
import AranzmaniLjeto from '../views/aranzmani/AranzmaniLjeto.vue'
import AranzmaniZima from '../views/aranzmani/AranzmaniZima.vue'
import AranzmanDetalji from '../views/aranzmani/AranzmanStranica.vue'
import AranzmanDetaljiENG from '@/views/aranzmani/AranzmanStranicaENG.vue'
import AranzmaniZimaENG from '@/views/aranzmani/AranzmaniZimaENG.vue'
import AranzmaniLetoENG from '@/views/aranzmani/AranzmaniLetoENG.vue'
import AranzmaniEvropaENG from '@/views/aranzmani/AranzmaniEvropaENG.vue'
import PocetnaStranicaENG from '@/views/PocetnaStranicaENG.vue'
import GalerijaStranicaENG from '@/views/GalerijaStranicaENG.vue'
import MojNalogENG from '@/views/MojNalogENG.vue'
import ONamaENG from '@/views/ONamaENG.vue'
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
  // ---- ENG ----
  { path: '/en', name: 'PocetnaStranicaENG', component: PocetnaStranicaENG },
  { path: '/en/galerija', name: 'GalerijaStranicaENG', component: GalerijaStranicaENG },
  { path: '/en/nalog', name: 'MojNalogENG', component: MojNalogENG },
  { path: '/en/onama', name: 'ONamaENG', component: ONamaENG },

  {
    path: '/en/aranzmani',
    component: AranzmaniLayoutENG,
    children: [
      { path: 'evropa', name: 'AranzmaniEvropaENG', component: AranzmaniEvropaENG },
      { path: 'leto2025', name: 'AranzmaniLetoENG', component: AranzmaniLetoENG },
      { path: 'zima2025', name: 'AranzmaniZimaENG', component: AranzmaniZimaENG },
      { path: ':id', name: 'AranzmanDetaljiENG', component: AranzmanDetaljiENG }
    ]
  },
  { path: '/nalog', name: 'MojNalog', component: MojNalog },
  { path: '/onama', name: 'ONama', component: ONama },
]


const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

export default router
