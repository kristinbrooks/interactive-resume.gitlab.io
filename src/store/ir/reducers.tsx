import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'

export const irReducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    if (state.version === payload.version) {
      return state
    }
    return ({...state, version: payload.version, dummyList: payload.dummyList})
  }),
])
