import '@testing-library/jest-dom'
import '@testing-library/jest-dom/extend-expect'
import {render} from '@testing-library/react'
import axios from 'axios'
import React from 'react'
import {connect, Provider} from 'react-redux'
import App from '../components/App'
import {configureStore} from '../store/configureStore'
import MockAdapter from 'axios-mock-adapter'

const ConnectedApp = connect(state => ({ir: {dummyList: ['one']}}))(App)

function renderWithRedux(
  ui: any,
) {
  const store = configureStore()
  return {
    ...render(<Provider store={store}>{ui}</Provider>),
    // adding `store` to the returned utilities to allow us
    // to reference it in our tests (just try to avoid using
    // this to test implementation details).
    store,
  }
}

test('happy path', () => {
  const mockAxios = new MockAdapter(axios);
  const yamlData = `
---
dummyList:
- one
- two
- three
`.trim()
  mockAxios.onGet().reply(200, yamlData);

  const {getByTestId, getByText, unmount, container} = renderWithRedux(
    <ConnectedApp/>
  )
  expect(getByTestId('item-uno')).toBeVisible()
  expect(getByTestId('item-one')).toBeVisible()
})
