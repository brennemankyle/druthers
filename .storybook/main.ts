import { defineMain } from '@storybook/react-webpack5/node';

export default defineMain({
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [
    "@storybook/addon-webpack5-compiler-swc"
  ],
  "framework": "@storybook/react-webpack5",
  "staticDirs": ["../public"]
});