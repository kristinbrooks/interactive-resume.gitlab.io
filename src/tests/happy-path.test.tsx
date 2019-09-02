import '@testing-library/jest-dom'
import '@testing-library/jest-dom/extend-expect'
import {render} from '@testing-library/react'
import React from 'react'
import {connect, Provider} from 'react-redux'
import App from '../components/App'
import {configureStore} from '../store/configureStore'

const ConnectedApp = connect(state => ({}))(App)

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

test('can render with redux with custom initial state', () => {
  const {getByTestId, getByText, unmount, container} = renderWithRedux(
    <ConnectedApp/>
  )
  expect(getByTestId('item-uno')).toBeVisible()
  expect(getByTestId('item-one')).toBeVisible()
})
