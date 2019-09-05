export interface Item {
  name: string
  desc: string
}

export interface Items extends Array<Item> {
}

export interface SkillsList {
  skillsList: Items,
}

export interface State extends SkillsList {
}

export const defaultState: State = {
  skillsList: [],
}

