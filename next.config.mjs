const withNextIntl = import('next-intl/plugin')
  .then(({ default: nextIntl }) => nextIntl('./src/lib/i18n/navigation.ts'));

const config = {
  experimental: {
    typedRoutes: true,
    serverActions: true
  }
};

export default (await withNextIntl).withConfig(config);
