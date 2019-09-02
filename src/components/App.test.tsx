import {mount} from 'enzyme'
import 'jest-enzyme'
import React from 'react'
import App from './App'

it('renders without crashing', () => {
  const app = mount(<App/>)
  const lineOne = <li>one</li>
  expect(app).toIncludeText('one')
  // expect(app).toContainReact(lineOne)
})
