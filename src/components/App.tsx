import {Classes} from '@blueprintjs/core'
import React from 'react'
import './App.scss'

const App = () => {
  return (
    <div className={Classes.RUNNING_TEXT}>
      <ul>
        <li>one</li>
        <li>two</li>
        <li>three</li>
      </ul>
    </div>
  )
}

export default App