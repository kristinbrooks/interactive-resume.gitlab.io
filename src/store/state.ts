export interface Item {
  name: string
  desc: string
}

export interface Items extends Array<Item> {
}

// TODO: remove duplication of interfaces
export interface SkillsList {
  skillsList: Items,
}

export interface FilteredSkillsList {
  filteredSkillsList: Items,
}

export interface SkillsSearchText {
  skillsSearchText: string,
}

export interface State extends SkillsList, FilteredSkillsList, SkillsSearchText {
}

export const defaultState: State = {
  skillsList: [],
  filteredSkillsList: [],
  skillsSearchText: '',
}

