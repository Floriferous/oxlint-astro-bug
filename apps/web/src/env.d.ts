/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare global {
  interface Window {
    __northstarMenuInitialized__?: boolean;
  }
}

export type SiteUrlEnv = ImportMetaEnv['SITE_URL'];
