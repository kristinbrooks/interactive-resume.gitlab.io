export interface Item {
  value: string
}

export interface IrState {
  version: string
  dummyList: Item[],
}

export const defaultState: IrState = {
  version: '',
  dummyList: [],
}

