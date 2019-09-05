import '@testing-library/jest-dom'
import '@testing-library/jest-dom/extend-expect'
import {render, waitForElement} from '@testing-library/react'
import axios from 'axios'
import MockAdapter from 'axios-mock-adapter'
import {readFileSync} from 'fs'
import React from 'react'
import {connect, Provider} from 'react-redux'
import App from '../components/App'
import {configureStore} from '../store/configureStore'
import {defaultState} from '../store/state'

const mockAxios = new MockAdapter(axios)
const yamlData = readFileSync('public/interactive-resume-data-dev-and-test-fixture.yml', 'utf8')
mockAxios.onGet().reply(200, yamlData)

const ConnectedApp = connect(_ => (defaultState))(App)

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

  const itemElement = await waitForElement(
    () => getByTestId('item-one')
  )

  expect(itemElement).toBeVisible()
})
