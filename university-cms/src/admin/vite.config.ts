import { mergeConfig, type UserConfig } from 'vite';

export default (config: UserConfig) => {
  // Important: always return the modified config
  return mergeConfig(config, {
    server: {
      host: true,
      allowedHosts: ['work-2-xeblgelkwmpaoesi.prod-runtime.all-hands.dev']
    },
    resolve: {
      alias: {
        '@': '/src',
      },
    },
  });
};