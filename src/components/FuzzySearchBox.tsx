import Fuse from 'fuse.js'
import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {Item, SkillsList} from '../store/state'

type FuzzySearchBoxStateProps = SkillsList
type FuzzySearchBoxDispatchProps = ReturnType<typeof mapDispatchToProps>

type FuzzySearchBoxProps = FuzzySearchBoxStateProps & FuzzySearchBoxDispatchProps

function FuzzySearchBox(props: FuzzySearchBoxProps) {
  const options = {
    keys: ['name']
  }
  const fuse = new Fuse(props.skillsList, options)
  const searchResults = fuse.search('hacking')
  console.log(searchResults)

  return (
    <div>
      <p>Search Results</p>
      <ul>
        {
          searchResults.map((item: Item) => {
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
