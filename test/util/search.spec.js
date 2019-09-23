import search from '../../util/search'

describe('search', () => {
  let keys
  let itemList1
  let itemList2
  let itemList3
  let items

  beforeEach(() => {
    keys = ['id', 'desc']
    itemList1 = [{ id: 'aa', desc: 'one cc' }]
    itemList2 = [{ id: 'ab', desc: 'two' }, { id: 'cc', desc: 'three' }]
    itemList3 = [{ id: 'zz', desc: 'nine' }]
    items = [itemList1, itemList2, itemList3]
  })

  test('single id match works', () => {
    const result = search(keys, items, 'aa')
    expect(result[0].length).toEqual(1)
    expect(result[1].length).toEqual(0)
    expect(result[2].length).toEqual(0)
    expect(result[0]).toEqual(itemList1)
  })

  test('multiple id match works', () => {
    const result = search(keys, items, 'a')
    expect(result[0].length).toEqual(1)
    expect(result[1].length).toEqual(1)
    expect(result[2].length).toEqual(0)
    expect(result[0]).toEqual(itemList1)
    expect(result[1][0]).toEqual(itemList2[0])
  })

  test('id and desc match works', () => {
    const result = search(keys, items, 'cc')
    expect(result[0].length).toEqual(1)
    expect(result[1].length).toEqual(1)
    expect(result[2].length).toEqual(0)
    expect(result[0]).toEqual(itemList1)
    expect(result[1][0]).toEqual(itemList2[1])
  })

  test('flat item array works', () => {
    const result = search(keys, itemList2, 'ab')
    expect(result.length).toEqual(1)
    expect(result[0]).toEqual(itemList2[0])
  })
})
