/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_VANIRA_AGENT_ID: string;
  readonly VITE_VANIRA_PK_KEY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
