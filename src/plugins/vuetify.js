/**
 * plugins/vuetify.js
 *
 * Framework documentation: https://vuetifyjs.com`
 */

// Composables
// import { h } from 'vue'
// import { Iconsax } from 'vue-iconsax'
import { createVuetify } from 'vuetify'

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'system',
  },
  // icons: {
  //   defaultSet: 'mdi',
  //   sets: {
  //     isax: {
  //       component: props => {
  //         return h(Iconsax, {
  //           icon: props.icon,
  //           size: props.size,
  //           class: props.class,
  //           variant: 'Linear',
  //         })
  //       },
  //     },
  //   },
  // },
})
