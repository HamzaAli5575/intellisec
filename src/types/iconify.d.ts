// FILE: src/types/iconify.d.ts (CREATE THIS NEW FILE)

declare namespace JSX {
  interface IntrinsicElements {
    'iconify-icon': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
      icon?: string;
      width?: number | string;
      height?: number | string;
      inline?: boolean;
    };
  }
}