import {createReducer} from 'deox'
import {combineReducers} from 'redux'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'

const reducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    return ({...state, ...payload})
  }),
])

export const rootReducer = combineReducers({
  ir: reducer,
})


