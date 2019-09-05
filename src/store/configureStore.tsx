import {applyMiddleware, createStore} from 'redux'
import {composeWithDevTools} from 'redux-devtools-extension'
import thunk from 'redux-thunk'
import {rootReducer} from './ir/reducers'

export function configureStore() {
  const middlewares = [thunk]
  const middleWareEnhancer = applyMiddleware(...middlewares)

  return createStore(
    rootReducer,
    composeWithDevTools(middleWareEnhancer)
  )
}
