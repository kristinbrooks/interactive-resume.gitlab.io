import {ActionCreator, AnyAction} from 'deox'
import {rootReducer} from './reducers'


// This COULD validate the allowed string patterns.  See https://medium.com/@dhruvrajvanshi/advanced-typescript-patterns-6cf8826c7944
// Could also validate action to be a thunk
export type AsyncActionLifecycleMap = {
  started: ActionCreator<AnyAction>
  action: any
  complete: ActionCreator<any>
  error: any
}

export type RootState = ReturnType<typeof rootReducer>
