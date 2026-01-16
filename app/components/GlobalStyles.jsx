'use client';

import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    --color-primary: #FFD700; /* Gold/Yellow */
    --color-primary-dark: #F4B400;
    --color-secondary: #4CAF50; /* Green */
    --color-text: #333333;
    --color-bg: #FFFFFF;
    --color-bg-alt: #F9F9F9;
    --font-main: 'Inter', sans-serif; /* Fallback if Google font not loaded, though we use Geist in layout */
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: var(--font-geist-sans), sans-serif;
    background-color: var(--color-bg);
    color: var(--color-text);
    line-height: 1.6;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul {
    list-style: none;
  }

  button {
    cursor: pointer;
    border: none;
    font-family: inherit;
  }
`;

export default GlobalStyles;
