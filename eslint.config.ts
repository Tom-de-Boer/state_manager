// @ts-check

import * as eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import {  globalIgnores } from "eslint/config";
import * as globals from "globals";



export default tseslint.config(
  eslint.configs.recommended,
  tseslint.configs.recommended,
  [
	globalIgnores([
		"!node_modules/", // unignore `node_modules/` directory
		"node_modules/*", // ignore its content
        "!node_modules_es/", // unignore `node_modules_es/` directory
		"node_modules_es/*", // ignore its content
        "!js/libs/", // unignore `libs/` directory
		"js/libs/*", // ignore its content
	])
    ],
    {
        languageOptions: {
            globals: {
                ...globals.browser,
            }
        },
        rules: {
                "no-console": "warn",
            "no-unused-vars": "warn",
            "no-undef": "warn"
       },
       
   },
   {
        files: ["**/*.d.ts"],
        rules: {
            "no-unused-vars": "off",
       },
       
   }
);