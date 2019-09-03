import Fuse from 'fuse.js'
import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {DummyList, Item} from '../store/state'

type ListStateProps = DummyList
type ListDispatchProps = ReturnType<typeof mapDispatchToProps>

type ListProps = ListStateProps & ListDispatchProps

function List(props: ListProps) {
  const options = {
    keys: ['value']
  }
  const fuse = new Fuse(props.dummyList, options)
  console.log(fuse.search('two'))

  return (
    <div>
      <ul>
        {
          props.dummyList.map((item: Item) => {
              const itemValue = item.value
              const span = <span data-testid={`item-${itemValue}`}>{itemValue}</span>
              return <li key={itemValue}>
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
