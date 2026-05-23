import React from 'react';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {AuthProvider, FavoritesProvider} from './src/shared/contexts';
import {authRepository} from './src/features/auth';
import {AppNavigator} from './src/app/navigation';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {retry: 2, staleTime: 5 * 60 * 1000},
    mutations: {retry: 0},
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider repository={authRepository}>
        <FavoritesProvider>
          <AppNavigator />
        </FavoritesProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
