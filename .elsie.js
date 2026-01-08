module.exports = {
  name: 'dropin-practice',
  api: {
    root: './src/api',
    importAliasRoot: '@/dropin-practice/api',
  },
  components: [
    {
      id: 'Components',
      root: './src/components',
      importAliasRoot: '@/dropin-practice/components',
      cssPrefix: 'dropin',
      default: true,
    },
  ],
  containers: {
    root: './src/containers',
    importAliasRoot: '@/dropin-practice/containers',
  },
};
