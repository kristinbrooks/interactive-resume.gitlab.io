import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'
import {combineReducers} from 'redux'

const reducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    return ({...state, ...payload})
  }),
])

export const rootReducer = combineReducers({
  ir: reducer,
})


