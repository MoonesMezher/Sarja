import { QueryClientProvider } from '@tanstack/react-query'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from '@/context/AuthContext'
import { ConfirmProvider } from '@/context/ConfirmContext'
import { queryClient } from '@/lib/query-client'

export const AppProviders = ({ children }) => (
    <HelmetProvider>
        <QueryClientProvider client={queryClient}>
            <AuthProvider>
                <ConfirmProvider>{children}</ConfirmProvider>
            </AuthProvider>
        </QueryClientProvider>
    </HelmetProvider>
)
