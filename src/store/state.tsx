export interface Item {
  value: string
}

export interface IrState {
  dummyList: Item[],
}

export const defaultState: IrState = {
  dummyList: [],
}

