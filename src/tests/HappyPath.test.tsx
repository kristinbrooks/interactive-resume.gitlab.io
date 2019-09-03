import '@testing-library/jest-dom'
import '@testing-library/jest-dom/extend-expect'
import {render, waitForElement} from '@testing-library/react'
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
import React from 'react'
import {connect, Provider} from 'react-redux'
import App from '../components/App'
import {configureStore} from '../store/configureStore'
import {defaultState} from '../store/ir/state'

const mockAxios = new MockAdapter(axios)
const yamlData = `
---
version: "1"
dummyList:
- one
- two
- three
`.trim()
mockAxios.onGet().reply(200, yamlData)

const ConnectedApp = connect(_ => ({ir: defaultState}))(App)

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

test('happy path', async () => {

  const {getByTestId} = renderWithRedux(
    <ConnectedApp/>
  )
  expect(getByTestId('item-uno')).toBeVisible()

  const itemElement = await waitForElement(
    () => getByTestId('item-one')
  )

  expect(itemElement).toBeVisible()
})
