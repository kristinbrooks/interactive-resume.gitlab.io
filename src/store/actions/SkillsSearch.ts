import {ActionCreator, createActionCreator} from 'deox'

// TODO: how to avoid having to specify 'ActionCreator<any>'?
export const SkillsSearch: ActionCreator<any> = createActionCreator(
  'SkillsSearch:Action',
  resolve => {
    return (payload: string) => {
      return resolve(payload)
    }
  }
)
