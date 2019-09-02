import {Classes} from '@blueprintjs/core'
import React from 'react'
import './App.scss'
import FetchData from './FetchData'

const App = () => {
  return (
    <div className={Classes.RUNNING_TEXT}>
      <FetchData/>
      <ul>
        <li>one</li>
        <li>two</li>
        <li>three</li>
      </ul>
    </div>
  )
}

export default App