import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import NurseryParadise from './NurseryParadise.jsx'
import store from './store.js'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <NurseryParadise />
    </Provider>
  </StrictMode>,
)
