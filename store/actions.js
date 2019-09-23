import { getData } from '../api/getData'
import parseData from '../util/parseData'
import search from '../util/search'
import * as types from './mutation_types'

export const loadData = ({ commit }) => commit(types.LOAD_DATA)
export const loadDataSuccess = ({ commit }, data) =>
  commit(types.LOAD_DATA_SUCCESS, data)
export const loadDataFailure = ({ commit }, data) =>
  commit(types.LOAD_DATA_FAILURE, data)

export const fetchData = ({ dispatch }) => {
  dispatch('loadData')

  getData()
    .then((response) => {
      const parsedData = parseData(response.data)
      dispatch('loadDataSuccess', parsedData)
    })
    .catch((error) => {
      // just display the error in the list
      dispatch('loadDataFailure', [{ id: 'error', desc: error.response.data }])
    })
}

export const updateSkillsSearchText = ({ commit }, data) =>
  commit(types.UPDATE_SKILLS_SEARCH_TEXT, data)
export const searchSkillsSuccess = ({ commit }, data) =>
  commit(types.SEARCH_SKILLS_SUCCESS, data)

export const searchSkills = ({ state, dispatch, _ }) => {
  let filteredSkills = []
  if (state.skillsSearchText !== '') {
    filteredSkills = search(
      ['desc', 'id'],
      state.skills,
      state.skillsSearchText
    )
    dispatch('searchSkillsSuccess', filteredSkills)
  }
}
