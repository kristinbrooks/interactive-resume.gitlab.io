import {createReducer} from 'deox'
import search from '../util/search'
import {DataFetch} from './actions/DataFetch'
import {SkillsSearch} from './actions/SkillsSearch'
import {defaultState, Items} from './state'

export const rootReducer = createReducer(defaultState, handleAction => [
  handleAction(DataFetch.complete, (state, {payload}) => {
    return ({...state, ...payload})
  }),
  handleAction(SkillsSearch, (state, {payload}) => {
    const skillsSearchText = payload
    let filteredSkillsList: Items = []
    if (skillsSearchText !== '') {
      filteredSkillsList = search(['name', 'desc'], state.skillsList, skillsSearchText)
    }

    return ({...state, filteredSkillsList: filteredSkillsList, skillsSearchText: skillsSearchText})
  }),
])


