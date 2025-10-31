// Type declarations for third-party libraries

// Lucide Icons
declare module 'lucide-react' {
  import { LucideProps } from 'lucide-react';
  
  export const Check: React.FC<LucideProps>;
  export const ChevronDown: React.FC<LucideProps>;
  export const ChevronRight: React.FC<LucideProps>;
  export const ChevronUp: React.FC<LucideProps>;
  export const Circle: React.FC<LucideProps>;
  export const Menu: React.FC<LucideProps>;
  export const Moon: React.FC<LucideProps>;
  export const Sun: React.FC<LucideProps>;
  export const X: React.FC<LucideProps>;
  // Add other icons as needed
}

// React Day Picker
declare module 'react-day-picker' {
  import { DayPicker as OriginalDayPicker } from 'react-day-picker';
  
  export const DayPicker: typeof OriginalDayPicker;
  export * from 'react-day-picker';
}

// Embla Carousel
declare module 'embla-carousel-react' {
  import { EmblaOptionsType } from 'embla-carousel';
  
  export default function useEmblaCarousel(
    options?: EmblaOptionsType
  ): [any, any];
}

// Recharts
declare module 'recharts' {
  export * from 'recharts';
}

// CMDK (Command Menu)
declare module 'cmdk' {
  export * from 'cmdk';
}

// Vaul (Drawer component)
declare module 'vaul' {
  export * from 'vaul';
}

// Input OTP
declare module 'input-otp' {
  export * from 'input-otp';
}

// React Resizable Panels
declare module 'react-resizable-panels' {
  export * from 'react-resizable-panels';
}

// Radix UI components - Handle both versioned and unversioned imports
declare module '@radix-ui/react-*' {
  const Component: React.FC<any>;
  export default Component;
  
  // Export all named exports
  export * from '@radix-ui/react-*';
}

// Handle versioned imports for Radix UI
declare module '@radix-ui/react-*/*' {
  const Component: React.FC<any>;
  export default Component;
  export * from '@radix-ui/react-*/*';
}

// Class Variance Authority
declare module 'class-variance-authority' {
  import { VariantProps } from 'class-variance-authority';
  
  export function cva<T extends Record<string, any>>(
    base: string,
    config: any
  ): (props?: any) => string;
  
  export type VariantProps<T extends (...args: any) => any> = any;
}

// React Hook Form
declare module 'react-hook-form' {
  export * from 'react-hook-form';
}

// Add any other missing module declarations here

// Global type extensions
declare namespace NodeJS {
  interface ProcessEnv {
    NODE_ENV: 'development' | 'production' | 'test';
    VITE_SUPABASE_URL: string;
    VITE_SUPABASE_ANON_KEY: string;
    // Add other environment variables here
  }
}

// Add global type for CSS modules
declare module '*.module.css' {
  const classes: { [key: string]: string };
  export default classes;
}

declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// Add type for SVG imports
// declare module '*.svg' {
//   import React from 'react';
//   export const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
//   const src: string;
//   export default src;
// }
