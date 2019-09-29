import defaultNormalizedStructure from './defaultNormalizedStateStructure'

export default () => ({
  aboutTitle: '',
  htmlAboutContent: '',
  headerName: '',
  headerContact: '',
  lists: defaultNormalizedStructure(),
  items: defaultNormalizedStructure(),
  searchText: '',
  filteredItemIds: [],
  error: '',
  isLoading: false,
})
