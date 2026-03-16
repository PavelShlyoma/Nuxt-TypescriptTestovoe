// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    typescript: {
        strict: true,
        typeCheck: true
    },
    imports: {
        dirs: ['composable']
    },
    ssr: true,
    css: ['~/assets/scss/main.scss'],

    vite: {
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: `
              @use "~/assets/scss/variables.scss" as *;
              @use "~/assets/scss/mixins.scss" as *;
                  `
                }
            }
        }
    },

    devtools: {enabled: true},

    app: {
        head: {
            title: 'Sneakers catalog',
            link: [{rel: 'icon', type: 'image/png', href: '/images/sneakers.png'}],
            meta: [
                {charset: 'utf-8'},
                {name: 'viewport', content: 'width=device-width, initial-scale=1'}
            ]
        }
    },

    modules: ['@nuxt/eslint', '@nuxt/image']
})