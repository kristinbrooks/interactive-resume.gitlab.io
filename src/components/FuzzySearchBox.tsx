import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {Item, Items, SkillsList} from '../store/state'
import search from '../util/search'

type FuzzySearchBoxStateProps = SkillsList
type FuzzySearchBoxDispatchProps = ReturnType<typeof mapDispatchToProps>

type FuzzySearchBoxProps = FuzzySearchBoxStateProps & FuzzySearchBoxDispatchProps

function FuzzySearchBox(props: FuzzySearchBoxProps) {
  const items: Items = props.skillsList
  const pattern = 'hacking skillz'
  const matchingItems = search(['name', 'desc'], items, pattern)

  return (
    <div>
      <p>Search Results</p>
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
    {},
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
