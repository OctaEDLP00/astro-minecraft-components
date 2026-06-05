import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

import expressiveCode from 'astro-expressive-code';

export default defineConfig({
  output: 'server',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [expressiveCode()]
})