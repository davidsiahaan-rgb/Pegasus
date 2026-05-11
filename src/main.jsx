import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/font-awesome.css'
import './assets/css/normalize.css'
import './assets/css/main.css'
import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './stores/store.js'
import configAxios from './configs/axios-configs.js'
import { QueryClientProvider, QueryClient } from '@tanstack/react-query'

const queryCLient = new QueryClient();
window.__TANSTACK_QUERY_CLIENT__ = queryCLient
configAxios()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryCLient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
