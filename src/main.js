import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { createI18n } from 'vue-i18n'

const messages = {
    sr: {
        nav: { home: "Početna", gallery: "Galerija", arrangements: "Aranžmani", account: "Moj nalog", about: "O nama" },
        home: { title: "Dobrodošli!", subtitle: "Najbolje ponude za vaše putovanje" },
        gallery: { title: "Galerija putovanja" },
        arrangements: { title: "Ponuda aranžmana" },
        account: { title: "Moj nalog" },
        about: { title: "O nama" }
    },
    en: {
        nav: { home: "Home", gallery: "Gallery", arrangements: "Arrangements", account: "My account", about: "About us" },
        home: { title: "Welcome!", subtitle: "Best offers for your journey" },
        gallery: { title: "Travel gallery" },
        arrangements: { title: "Arrangements" },
        account: { title: "My account" },
        about: { title: "About us" }
    }
}

const i18n = createI18n({
    locale: 'sr',
    fallbackLocale: 'en',
    messages,
})

createApp(App).use(router).use(i18n).mount('#app')
