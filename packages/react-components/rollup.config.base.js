const resolve = require('@rollup/plugin-node-resolve');
const commonjs = require('@rollup/plugin-commonjs');
const external = require('rollup-plugin-peer-deps-external');
const postcss = require('rollup-plugin-postcss');
const esbuild = require('rollup-plugin-esbuild').default;
const alias = require('@rollup/plugin-alias');
const path = require('path');
const fs = require('fs');
const packageJson = require('./package.json');

const projectRootDir = path.resolve(__dirname);

const pathCache = {};

/** The oldest JavaScript the published files use. */
const target = 'es2017';

/**
 * @type {import('rollup').RollupOptions}
 */
module.exports = {
  input: 'src/index.ts',
  watch: true,
  /**
   * @type {import('rollup').OutputOptions[]}
   */
  output: [
    {
      dir: 'dist/es',
      format: 'es',
      sourcemap: true,
      esModule: true,
      preserveModules: true,
      preserveModulesRoot: 'src',
      exports: 'named'
    }
  ],
  external: [...Object.keys(packageJson.peerDependencies)],
  plugins: [
    external(),
    resolve(),
    commonjs(),
    alias({
      entries: [
        {
          find: '@src',
          replacement: path.resolve(projectRootDir, 'src'),
          customResolver: (p) => {
            if (pathCache[p]) {
              return pathCache[p];
            }

            if (fs.existsSync(p) && fs.lstatSync(p).isDirectory()) {
              const tsResolvedPath = path.resolve(p, 'index.ts');
              if (fs.existsSync(tsResolvedPath)) {
                pathCache[p] = tsResolvedPath;
                return tsResolvedPath;
              }
              const tsxResolvedPath = path.resolve(p, 'index.tsx');
              if (fs.existsSync(tsxResolvedPath)) {
                pathCache[p] = tsxResolvedPath;
                return tsxResolvedPath;
              }
            } else {
              const tsResolvedPath = path.resolve(`${p}.ts`);
              if (fs.existsSync(tsResolvedPath)) {
                pathCache[p] = tsResolvedPath;
                return tsResolvedPath;
              }
              const tsxResolvedPath = path.resolve(`${p}.tsx`);
              if (fs.existsSync(tsxResolvedPath)) {
                pathCache[p] = tsxResolvedPath;
                return tsxResolvedPath;
              }
            }

            return p;
          }
        }
      ]
    }),
    esbuild({
      include: /\.[jt]sx?$/,
      exclude: /node_modules/,
      sourceMap: true,
      target,
      jsx: 'transform',
      jsxFactory: 'React.createElement',
      jsxFragment: 'React.Fragment',
      tsconfig: 'tsconfig.prod.json',
      loaders: {
        '.json': 'json',
        '.js': 'jsx'
      }
    }),
    // The dependencies copied into dist are compiled to the same target as our own files.
    // CodeSandbox's packager skips a file with newer syntax, which breaks the playground preview.
    esbuild({
      include: /node_modules\/.*\.[cm]?js$/,
      exclude: [],
      sourceMap: true,
      target,
      tsconfig: false,
      loaders: {
        '.mjs': 'js',
        '.cjs': 'js'
      }
    }),
    postcss()
  ],
  onwarn(warning, warn) {
    if (warning.code === 'MODULE_LEVEL_DIRECTIVE' && warning.message.includes('use client')) {
      return;
    }
    // Rollup fails to find where the 'use client' above is in a compiled dependency, and warns about that too.
    if (warning.code === 'SOURCEMAP_ERROR' && warning.pos === 0 && warning.id.includes('node_modules')) {
      return;
    }
    warn(warning);
  }
};
