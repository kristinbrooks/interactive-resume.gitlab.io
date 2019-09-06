import {createReducer} from 'deox'
import {DataFetch} from './actions/DataFetch'
import {SkillsSearch} from './actions/SkillsSearch'
import {defaultState} from './state'

export const rootReducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    return ({...state, ...payload})
  }),
  handleAction(SkillsSearch.action, (state, {payload}) => ({
    ...state,
    skillsSearchText: payload.skillsSearchText,
  })),
])


