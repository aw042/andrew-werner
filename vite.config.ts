import { defineConfig } from 'vite';
import { qwikVite } from '@builder.io/qwik/optimizer';
import { qwikCity } from '@builder.io/qwik-city/vite';
import tsconfigPaths from 'vite-tsconfig-paths';
import federation from '@originjs/vite-plugin-federation';

export default defineConfig(({ command, mode, ssrBuild }) => {
  const isSsr = ssrBuild || process.argv.includes('--ssr');
  return {
    plugins: [
      qwikCity(),
      qwikVite(),
      tsconfigPaths(),
      !isSsr && federation({
        name: 'andrew-werner-site',
        filename: 'remoteEntry.js',
        exposes: {
          './BusinessSection': './src/components/business.tsx',
          './CloudSection': './src/components/cloud.tsx',
          './ExpertiseSection': './src/components/expertise.tsx',
          './ProgrammingSection': './src/components/programming.tsx',
          './EducationSection': './src/components/education.tsx',
          './AdvocacySection': './src/components/advocacy.tsx',
          './ReflectionsSection': './src/components/reflections.tsx',
          './CredentialsSection': './src/components/credentials.tsx',
        },
        shared: ['@builder.io/qwik'],
      }),
    ],
    build: {
      target: 'esnext',
      minify: false,
      cssCodeSplit: false,
    },
    preview: {
      headers: {
        'Cache-Control': 'public, max-age=600',
      },
    },
  };
});
