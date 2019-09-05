import Fuse from 'fuse.js'
import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {SkillsList, Item} from '../store/state'

type ListStateProps = SkillsList
type ListDispatchProps = ReturnType<typeof mapDispatchToProps>

type ListProps = ListStateProps & ListDispatchProps

function List(props: ListProps) {
  const options = {
    keys: ['name']
  }
  const fuse = new Fuse(props.skillsList, options)
  console.log(fuse.search('two'))

  return (
    <div>
      <ul>
        {
          props.skillsList.map((item: Item) => {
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

export default connect<ListStateProps,
  ListDispatchProps,
  {},
  RootState>(
  mapStateToProps,
  mapDispatchToProps,
)(List)
