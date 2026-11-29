import { createRoot } from 'react-dom/client';
import "@/shared/styles/index.ts";
import App from './app/App.tsx';
import { captureReturnUrl } from '@/features/auth/helpers/returnUrl';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

captureReturnUrl();

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
)
