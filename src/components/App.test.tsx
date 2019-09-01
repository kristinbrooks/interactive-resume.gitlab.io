import 'jest-enzyme';
import React from 'react'
import App from './App'
import {shallow} from 'enzyme'

it('renders without crashing', () => {
  const app = shallow(<App/>)
  const lineOne = <li>one</li>
  expect(app).toContainReact(lineOne)
})
