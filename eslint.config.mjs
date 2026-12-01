import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import firebaseRulesPlugin from '@firebase/eslint-plugin-security-rules';

const eslintConfig = [
  {
    ignores: [
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'next-env.d.ts',
      'node_modules/**',
      '.playwright-cli/**',
    ],
  },
  ...nextVitals,
  ...nextTs,
  {
    ...firebaseRulesPlugin.configs['flat/recommended'],
    files: ['firestore.rules', 'DRAFT_firestore.rules'],
  },
];

export default eslintConfig;
