import { createRoot } from 'react-dom/client'
import { BrowserRouter  } from 'react-router-dom';
import { store } from './redux/store'
import { Provider } from 'react-redux'
import './index.css'
import 'normalize.css';

import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <BrowserRouter>
        <Provider store={store}>
            <App />
        </Provider>
    </BrowserRouter>
    
)
