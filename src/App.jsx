import { useEffect, useState } from 'react'
import './App.css'

import { TonConnectButton } from '@tonconnect/ui-react'
import { RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import appRouter  from './routes/Routes'

function App() {

  return (
    <div>
      <RouterProvider router={appRouter} />
      <Toaster
        position="top-center"
        reverseOrder={false}
      />
    </div>
  )
}

export default App
