import js from '@eslint/js';
import globals from 'globals';

export default [
  // cópias da Joli Farm: o lint delas é lá
  { ignores: ['node_modules/', 'dist/', 'src/joli-farm/'] },
  js.configs.recommended,
  { languageOptions: { globals: globals.node } },
  { files: ['src/tela/**/*.js'], languageOptions: { globals: globals.browser } },
];
