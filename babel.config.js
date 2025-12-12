module.exports = function (api) {
  api.cache(true);
  let plugins = [];

  // Add data-source plugin for web builds in development
  if (process.env.NODE_ENV !== 'production') {
    plugins.push('@vibeappbuilder/babel-plugin-data-source');
  }

  return {
    presets: [['babel-preset-expo', { jsxImportSource: 'nativewind', unstable_transformImportMeta: true }], 'nativewind/babel'],

    plugins: [
      ...plugins,
      [
        'module-resolver',
        {
          root: ['.'],
          alias: {
            '~': './src',
            '@/components': './components',
            '@/store': './store',
          },
          extensions: ['.ios.ts', '.android.ts', '.ts', '.ios.tsx', '.android.tsx', '.tsx', '.jsx', '.js', '.json'],
        },
      ],
    ],
  };
};
