import { resolve } from 'path';
import { defineConfig } from 'electron-vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import Components from 'unplugin-vue-components/vite';

export default defineConfig({
  main: {},
  preload: {},
  renderer: {
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src'),
      },
    },
    plugins: [
      vue(),
      tailwindcss(),
      Components({
        dts: 'src/renderer/src/components.d.ts',
        dirs: ['src/renderer/src/shared/ui'],
        resolvers: [
          (componentName) => {
            if (componentName.startsWith('Ri'))
              return { name: componentName, from: '@remixicon/vue' };
            return undefined;
          },
        ],
      }),
    ],
  },
});
