import {connect} from 'react-redux'
import {applyMiddleware, createStore} from 'redux'
import {composeWithDevTools} from 'redux-devtools-extension'
import thunk from 'redux-thunk'
import {DataFetch} from './ir/actions/DataFetch'
import {rootReducer} from './root'

export function configureStore() {
  const middlewares = [thunk]
  const middleWareEnhancer = applyMiddleware(...middlewares)

  const store = createStore(
    rootReducer,
    composeWithDevTools(middleWareEnhancer)
  )

  const mapDispatchToProps = (dispatch: any) => {
    dispatch({type: DataFetch.clientAction.type})
  }

  connect(null, mapDispatchToProps)

  return store
}
