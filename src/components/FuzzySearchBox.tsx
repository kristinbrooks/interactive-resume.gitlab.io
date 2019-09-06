import {InputGroup} from '@blueprintjs/core'
import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {SkillsSearch} from '../store/actions/SkillsSearch'
import {RootState} from '../store/root'
import {Item, Items, SkillsList, SkillsSearchText} from '../store/state'
import search from '../util/search'

type FuzzySearchBoxStateProps = SkillsList & SkillsSearchText
type FuzzySearchBoxDispatchProps = ReturnType<typeof mapDispatchToProps>

type FuzzySearchBoxProps = FuzzySearchBoxStateProps & FuzzySearchBoxDispatchProps

function FuzzySearchBox(props: FuzzySearchBoxProps) {
  const items: Items = props.skillsList
  const pattern = 'hacking skillz'
  const matchingItems = search(['name', 'desc'], items, pattern)

  const handleStringChange = function (handler: (value: string) => void) {
    return (event: React.FormEvent<HTMLElement>) => handler((event.target as HTMLInputElement).value)
  }

  return (
    <div>
      <p>Search Results</p>
      <InputGroup
        leftIcon="filter"
        // onChange={(skillsSearchText: string) => props.SkillsSearchAction(skillsSearchText)}
        onChange={handleStringChange((skillsSearchText: string) => props.SkillsSearchAction(skillsSearchText))}
        placeholder="search..."
        value={props.skillsSearchText}
      />
      <ul>
        {
          matchingItems.map((item: Item) => {
              const span = <span data-testid={`${item.name}`}>{item.desc}</span>
              return <li key={item.name}>
                {span}
              </li>
            }
          )
        }
      </ul>
    </div>
  )
}

const mapStateToProps = (state: RootState, _: any) => (state)

function mapDispatchToProps(dispatch: any) {
  return bindActionCreators(
    {
      SkillsSearchAction: SkillsSearch.action,
    },
    dispatch
  )
}

export default connect<FuzzySearchBoxStateProps,
  FuzzySearchBoxDispatchProps,
  {},
  RootState>(
  mapStateToProps,
  mapDispatchToProps,
)(FuzzySearchBox)
