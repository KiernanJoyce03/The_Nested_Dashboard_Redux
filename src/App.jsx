import React from 'react'
import DashboardLayout from './DashboardLayout'
import './App.css'
import {Provider} from 'react-redux'
import {store} from './Redux/store'



function App() {
  
  
  return (
    <Provider store={store}>
      <div>
          <DashboardLayout  />
      </div>
    </Provider>
  );
}

export default App
