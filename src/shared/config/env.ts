function requireEnv(key: string): string {
  const value = import.meta.env[key];
  if (!value) {
    throw new Error(`Variável de ambiente ausente: ${key}`);
  }
  return value;
}

function optionalEnv(key: string): string | undefined {
  return import.meta.env[key] || undefined;
}

export const env = {
  firebase: {
    authDomain: requireEnv("VITE_FIREBASE_AUTH_DOMAIN"),
    apiKey: requireEnv("VITE_FIREBASE_API_KEY"),
    projectId: requireEnv("VITE_FIREBASE_PROJECT_ID"),
    storageBucket: requireEnv("VITE_FIREBASE_STORAGE_BUCKET"),
    messagingSenderId: requireEnv("VITE_FIREBASE_MESSAGING_SENDER_ID"),
    appId: requireEnv("VITE_FIREBASE_APP_ID"),
    measurementId: optionalEnv("VITE_FIREBASE_MEASUREMENT_ID"),
  },
  server: {
    // Vazio em produção enquanto a API não tiver domínio definido.
    url: optionalEnv("VITE_SERVER_URL") ?? "",
    apiRoute: requireEnv("VITE_API_ROUTE"),
  },
  app: {
    // Vazio em produção enquanto o app principal não tiver domínio definido.
    mainAppUrl: optionalEnv("VITE_SANTA_AVALIA_MAIN_APP_URL") ?? "",
  },
  provider: {
    unisantaTenantId: requireEnv("VITE_UNISANTA_TENANT_ID"),
  },
} as const;