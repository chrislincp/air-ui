/// <reference types="vite/client" />
declare module 'virtual:air-api' {
  interface Row {
    name: string;
    type: string;
    required: boolean;
    initial?: string;
  }
  const api: Record<string, { props: Row[]; signature?: string }>;
  export default api;
}
