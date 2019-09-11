import {createActionCreator} from 'deox'
import {Dispatch} from 'redux'
import {getData} from '../../api/getData'

import {AsyncActionLifecycleMap} from '../root'

function dataFetchThunk() {
  return async (dispatch: Dispatch) => {
    dispatch(DataFetch.started())

    try {
      const data = await getData()
      dispatch(DataFetch.complete(data))
    } catch (error) {
      dispatch(DataFetch.error(error))
    }
  }
}

export const DataFetch: AsyncActionLifecycleMap = {
  started: createActionCreator('DataFetch:Started'),
  action: dataFetchThunk,
  complete: createActionCreator(
    'DataFetch:Complete',
    resolve => (payload: {}) => resolve(payload)
  ),
  error: createActionCreator('DataFetch:Error', resolve => (error: any) =>
    resolve(error)
  ),
}

