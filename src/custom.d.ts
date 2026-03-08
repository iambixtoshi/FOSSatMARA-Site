// Type declarations for non-TS imports (CSS modules, images) so the
// TypeScript language server and compiler don't report "Cannot find module" errors.

/// <reference types="react" />

declare module '*.module.css';
declare module '*.module.scss';
declare module '*.css';
declare module '*.scss';

// Generic asset modules
declare module '*.svg' {
  const content: string;
  export default content;
}

declare module '*.png' {
  const content: string;
  export default content;
}

declare module '*.jpg' {
  const content: string;
  export default content;
}

declare module '*.jpeg' {
  const content: string;
  export default content;
}

declare module '*.gif' {
  const content: string;
  export default content;
}

// Provide a minimal global JSX namespace so `JSX.Element` and JSX typings
// are available to the TypeScript language server when React types are present.
declare global {
  namespace JSX {
    // Allow any intrinsic elements to avoid missing element-type errors in simple projects.
    interface IntrinsicElements {
      [elemName: string]: any;
    }

    // Map Element to React's ReactElement when available.
    interface Element extends React.ReactElement<any, any> {}
  }
}

export {};
