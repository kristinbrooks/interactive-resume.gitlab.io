import {createActionCreator} from 'deox'
import {Dispatch} from 'redux'
import {getData} from '../../../api/getData'

import {ActionLifecycleMap} from '../../root'

function dataFetchThunk() {
  return async (dispatch: Dispatch) => {
    dispatch(DataFetch.started())

    try {
      const data = await getData()
      dispatch(DataFetch.complete(data))
    } catch (error) {
      dispatch(DataFetch.clientError(error))
    }
  }
}

export const DataFetch: ActionLifecycleMap = {
  started: createActionCreator('DataFetch:Started'),
  clientAction: dataFetchThunk,
  complete: createActionCreator(
    'DataFetch:Complete',
    resolve => (payload: {}) => resolve(payload)
  ),
  clientError: createActionCreator('DataFetch:ClientError', resolve => (error: any) =>
    resolve(error)
  ),
}

