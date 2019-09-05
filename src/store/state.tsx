export interface Item {
  name: string
  desc: string
}

export interface Items extends Array<Item> {
}

export interface DummyList {
  dummyList: Items,
}

export interface State extends DummyList {
}

export const defaultState: State = {
  dummyList: [],
}

