import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'
import {combineReducers} from 'redux'

const reducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    if (state.version === payload.version) {
      return state
    }
    return ({...state, ...payload})
  }),
])

export const rootReducer = combineReducers({
  ir: reducer,
})


