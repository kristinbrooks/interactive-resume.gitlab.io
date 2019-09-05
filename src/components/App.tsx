import {Classes} from '@blueprintjs/core'
import React from 'react'
import './App.scss'
import AppInit from './AppInit'
import FuzzySearchBox from './FuzzySearchBox'
import List from './List'

const App = () => {
  return (
    <div className={Classes.RUNNING_TEXT}>
      <AppInit/>
      <h1>Skills</h1>
      <List/>
      <FuzzySearchBox/>
    </div>
  )
}

export default App