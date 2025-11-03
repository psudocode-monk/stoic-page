import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import appRouter from './routes/appRouter.jsx'

createRoot(document.getElementById('root')).render(

    <RouterProvider router = {appRouter} />

)
