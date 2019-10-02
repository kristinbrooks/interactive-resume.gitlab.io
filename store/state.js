import defaultNormalizedStructure from './defaultNormalizedStateStructure'
import { allSkillLevelKeys } from './skillLevels'

export default () => ({
  aboutTitle: '',
  htmlAboutContent: '',
  headerName: '',
  headerContact: '',
  lists: defaultNormalizedStructure(),
  items: defaultNormalizedStructure(),
  searchText: '',
  selectedSkillLevels: allSkillLevelKeys,
  filteredItemIds: [],
  error: '',
  isLoading: false,
})
