import search from '../../util/search'

describe('search', () => {
  let keys
  let items

  beforeEach(() => {
    keys = ['id', 'desc']
    items = [
      { id: 'aa', desc: 'one bb' },
      { id: 'ab', desc: 'two' },
      { id: 'bb', desc: 'three' },
    ]
  })

  test('single id match works', () => {
    const resultAA = search(keys, items, 'aa')
    expect(resultAA.length).toEqual(1)
    expect(resultAA[0].id).toEqual('aa')
  })

  test('multiple id match works', () => {
    const resultAB = search(keys, items, 'a')
    expect(resultAB.length).toEqual(2)
    expect(resultAB[0].id).toEqual('aa')
    expect(resultAB[1].id).toEqual('ab')
  })

  test('id and desc match works', () => {
    const resultAB = search(keys, items, 'bb')
    expect(resultAB.length).toEqual(2)
    expect(resultAB[0].id).toEqual('aa')
    expect(resultAB[1].id).toEqual('bb')
  })
})
