'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import React, { useState } from 'react';

export default function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        // Cachear datos como "frescos" durante 45 segundos para evitar re-fetches en navegaciones rápidas sin penalizar CPU
        staleTime: 45 * 1000,
        // Mantener datos en memoria del cliente por 5 minutos
        gcTime: 5 * 60 * 1000,
        // Revalidar en segundo plano al volver a la ventana/pestaña
        refetchOnWindowFocus: true,
        // Revalidar si se reconecta la red
        refetchOnReconnect: true,
        // Reintentar solicitudes fallidas una sola vez
        retry: 1,
      },
    },
  }));

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
