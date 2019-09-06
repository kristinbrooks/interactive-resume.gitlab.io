import {createActionCreator} from 'deox'

export const SkillsSearch = {
  action: createActionCreator(
    'SkillsSearch:Action',
    resolve => (skillsSearchText: string) => resolve({skillsSearchText}),
  ),
}

