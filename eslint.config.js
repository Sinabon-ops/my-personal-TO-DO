import next from 'eslint-config-next';
import tailwind from 'eslint-plugin-tailwindcss';
import prettier from 'eslint-config-prettier';

export default [
  ...next(),
  {
    plugins: {
      tailwindcss: tailwind
    },
    rules: {
      'tailwindcss/classnames-order': 'warn',
      'tailwindcss/no-custom-classname': 'off'
    },
    settings: {
      tailwindcss: {
        config: 'tailwind.config.ts'
      }
    }
  },
  prettier
];
