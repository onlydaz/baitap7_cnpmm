import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/index.js",
  output: [
    {
      file: "dist/index.cjs.js",
      format: "cjs",
      sourcemap: true,
      exports: "named"
    },
    {
      file: "dist/index.esm.js",
      format: "esm",
      sourcemap: true
    },
  ],
  plugins: [
    resolve({
      browser: true
    }),
    commonjs(),
    babel({
      exclude: "node_modules/**",
      babelHelpers: "bundled",
      presets: [
        "@babel/preset-env",
        "@babel/preset-react"
      ]
    }),
    typescript({
      declaration: true,
      declarationDir: "dist",
      exclude: "**/*.test.*"
    })
  ],
  external: ["react", "react-dom"],
};
