import {FlatCompat} from "@eslint/eslintrc";
import js from "@eslint/js";
import {dirname} from "node:path";
import {fileURLToPath} from "node:url";

const compat=new FlatCompat({
 baseDirectory:dirname(fileURLToPath(import.meta.url)),
 recommendedConfig:js.configs.recommended,
 allConfig:js.configs.all
});

export default [
 ...compat.extends("next/core-web-vitals","next/typescript"),
 {
  rules:{
   "@next/next/no-html-link-for-pages":"off",
   "react/no-unescaped-entities":"off"
  }
 }
];
