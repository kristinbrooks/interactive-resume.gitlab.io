import {Classes} from '@blueprintjs/core'
import React from 'react'
import './App.scss'
import FetchData from './FetchData'
import List from './List'

const App = () => {
  return (
    <div className={Classes.RUNNING_TEXT}>
      <FetchData/>
      <List/>
    </div>
  )
}

export default App