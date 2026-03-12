import { createRoot } from 'react-dom/client'
import './index.css'
import { Provider } from 'react-redux'
import { store } from './store/store.jsx'
import AppRouter from './router/AppRouter.jsx'
import { QueryClient,QueryClientProvider } from '@tanstack/react-query'
  import { ToastContainer } from 'react-toastify';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
    <Provider store={store}>
    <QueryClientProvider client={queryClient}>
        <AppRouter />
        <ToastContainer />
    </QueryClientProvider>
    </Provider>
)
