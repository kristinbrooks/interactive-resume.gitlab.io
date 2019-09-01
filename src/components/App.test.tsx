import React from 'react'
import App from './App'
import {shallow} from 'enzyme'

it('renders without crashing', () => {
  const app = shallow(<App/>)
  const lineOne = <li>one</li>
  // TODO: figure out how to get better diff output from assertion than boolean
  expect(app.contains(lineOne)).toEqual(true)
})
