import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {IrState, Item} from '../store/state'

type ListStateProps = {
  ir: IrState,
}
type ListDispatchProps = ReturnType<typeof mapDispatchToProps>

type ListProps = ListStateProps & ListDispatchProps

function List(props: ListProps) {
  return (
    <div>
      <ul>
        {
          props.ir.dummyList.map((item: Item) => {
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

const mapStateToProps = (state: RootState, _: any) => ({
  ir: state.ir
})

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
