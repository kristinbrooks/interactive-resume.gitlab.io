import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'

export const rootReducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    return ({...state, ...payload})
  }),
])


