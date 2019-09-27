import defaultNormalizedStructure from './defaultNormalizedStateStructure'

export default () => ({
  headerName: '',
  headerContact: '',
  // new structure below
  lists: defaultNormalizedStructure(),
  items: defaultNormalizedStructure(),
  searchText: '',
  filteredItemIds: [],
  error: '',
  isLoading: false,
})
