export interface Item {
  name: string
  desc: string
}

export interface Items extends Array<Item> {
}

export interface SkillsList {
  skillsList: Items,
}

export interface SkillsSearchText {
  skillsSearchText: string,
}

export interface State extends SkillsList, SkillsSearchText {
}

export const defaultState: State = {
  skillsList: [],
  skillsSearchText: '',
}

