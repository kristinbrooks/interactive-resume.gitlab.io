import * as React from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {RootState} from '../store/root'
import {IrState} from '../store/ir/state'

type ListStateProps = {
  ir: IrState,
}
type ListDispatchProps = ReturnType<typeof mapDispatchToProps>

type ListProps = ListStateProps & ListDispatchProps

function List(props: ListProps) {
  console.log(props)
  return (
    <div>
      <ul>
        <li key="item-uno">
          <span data-testid="item-uno">uno</span>
        </li>
        {
          props.ir.dummyList.map((item) =>
            <li key={item}>
              <span data-testid={`item-${item}`}>{item}</span>
            </li>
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
