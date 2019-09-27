import search from '../../util/search'

describe('search', () => {
  let keys
  let items

  beforeEach(() => {
    keys = ['name', 'desc']
    items = [
      { id: 1, name: 'aa', desc: 'one cc' },
      { id: 2, name: 'ab', desc: 'two' },
      { id: 3, name: 'cc', desc: 'three' },
    ]
  })

  test('single id match works', () => {
    const result = search(keys, items, 'aa')
    expect(result).toEqual([1])
  })

  test('multiple id match works', () => {
    const result = search(keys, items, 'a')
    expect(result).toEqual([1, 2])
  })

  test('id and desc match works', () => {
    const result = search(keys, items, 'cc')
    expect(result).toEqual([1, 3])
  })
})
