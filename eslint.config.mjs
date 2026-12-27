import mantine from 'eslint-config-mantine';
import reactCompiler from 'eslint-plugin-react-compiler';
import tseslint from 'typescript-eslint';

export default tseslint.config(...mantine, {
  ignores: ['**/*.{mjs,cjs,js,d.ts,d.mts}'],
  plugins: { 'react-compiler': reactCompiler },
  rules: {
    'react-compiler/react-compiler': 'error',
  },
});
