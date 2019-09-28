import Vue from 'vue'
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
export const searchStart = ({ commit }) => commit(types.SEARCH_START)
export const searchSuccess = ({ commit }, data) =>
  commit(types.SEARCH_SUCCESS, data)

export const performSearch = ({ state, dispatch, _ }) => {
  if (state.searchText !== '') {
    const keys = ['name', 'searchableDesc']
    const items = R.map(
      (itemId) => state.items.byId[itemId],
      state.items.allIds
    )
    const pattern = state.searchText

    console.log('ABOUT TO START NEXTTICK 1')
    Vue.nextTick().then((result) => {
      dispatch('searchStart')
    })
    console.log('RETURNED FROM NEXTTICK 2')

    console.log('ABOUT TO START NEXTTICK 2')
    Vue.nextTick().then((result) => {
      console.log('ABOUT TO START PROMISE')
      new Promise(function(resolve, reject) {
        console.log('-------------------> START EXECUTING SEARCH')
        const filteredItemIds = search(keys, items, pattern)
        console.log('-------------------> FINISHED EXECUTING SEARCH')
        resolve(filteredItemIds)
        // setTimeout(function() {
        // }, 3000)
      }).then((filteredItemIds) => {
        console.log('IN THEN')
        console.log(state.isLoading)
        dispatch('searchSuccess', filteredItemIds)
      })
    })
    console.log('RETURNED FROM NEXTTICK 2')

    // console.log('ABOUT TO START PROMISE')
    // new Promise(function(resolve, reject) {
    //   console.log('-------------------> START EXECUTING SEARCH')
    // const filteredItemIds = search(keys, items, pattern)
    //   console.log('-------------------> FINISHED EXECUTING SEARCH')
    //   resolve(filteredItemIds)
    //   // setTimeout(function() {
    //   // }, 3000)
    // }).then((filteredItemIds) => {
    //   console.log('IN THEN')
    //   console.log(state.isLoading)
    //   dispatch('searchSuccess', filteredItemIds)
    // })
  }
}
