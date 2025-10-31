/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

// Environment Variables
interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_APP_NAME: string;
  readonly VITE_APP_VERSION: string;
  // Add other environment variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// CSS Modules
declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

// Assets
declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.svg' {
  import * as React from 'react';
  
  export const ReactComponent: React.FunctionComponent<
    React.SVGProps<SVGSVGElement> & { title?: string }
  >;

  const src: string;
  export default src;
}

declare module '*.webp' {
  const src: string;
  export default src;
}

// Web Workers
declare module '*?worker' {
  const worker: () => Worker;
  export default worker;
}

declare module '*?worker&inline' {
  const worker: () => Worker;
  export default worker;
}

declare module '*?url' {
  const url: string;
  export default url;
}

// Markdown files
declare module '*.md' {
  const content: string;
  export default content;
}

// Environment variables in client-side code
type Env = {
  MODE: 'development' | 'production' | 'test';
  DEV: boolean;
  PROD: boolean;
  SSR: boolean;
};

declare const __APP_ENV__: Env;
