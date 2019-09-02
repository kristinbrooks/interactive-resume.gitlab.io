import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {defaultState} from './state'

export const irReducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    console.log(payload)
    return ({...state, dummyList: payload.dummyList})
  }),
])
