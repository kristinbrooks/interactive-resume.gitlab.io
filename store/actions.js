import * as R from 'ramda'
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
      const errorResponseData = error.response ? error.response.data : ''
      dispatch(
        'loadDataFailure',
        `${error} ${JSON.stringify(errorResponseData)}`
      )
    })
}

export const updateSearchText = ({ commit }, data) =>
  commit(types.UPDATE_SEARCH_TEXT, data)
export const searchSuccess = ({ commit }, data) =>
  commit(types.SEARCH_SUCCESS, data)

export const searchItemLists = ({ state, dispatch, _ }) => {
  if (state.searchText !== '') {
    const itemArrays = R.map((itemListKey) => state.itemLists[itemListKey])(
      state.itemListKeys
    )
    const filteredItemArrays = search(
      ['desc', 'id'],
      itemArrays,
      state.searchText
    )
    const filteredItemLists = {}
    const forEachIndexed = R.addIndex(R.forEach)
    forEachIndexed((itemListKey, idx) => {
      filteredItemLists[itemListKey] = filteredItemArrays[idx]
    })(state.itemListKeys)
    dispatch('searchSuccess', filteredItemLists)
  }
}
