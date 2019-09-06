import {ActionCreator, AnyAction} from 'deox'
import {rootReducer} from './reducers'


// This COULD validate the allowed string patterns.  See https://medium.com/@dhruvrajvanshi/advanced-typescript-patterns-6cf8826c7944
// Could also validate action to be a thunk
// Maybe validate that if there is a client/server action, there must also be client/server error?
export type ActionLifecycleMap = {
  started: ActionCreator<AnyAction>
  action?: any
  complete: ActionCreator<any>
  clientError?: any
}

export type RootState = ReturnType<typeof rootReducer>
