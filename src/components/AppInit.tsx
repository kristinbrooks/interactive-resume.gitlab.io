import * as React from 'react'
import {useEffect} from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {DataFetch} from '../store/ir/actions/DataFetch'
import {IrState} from '../store/ir/state'
import {RootState} from '../store/root'

type AppInitStateProps = {
  ir: IrState,
}

type AppInitDispatchProps = ReturnType<typeof mapDispatchToProps>

type AppInitProps = AppInitStateProps & AppInitDispatchProps

function AppInit(props: AppInitProps) {
  const {dummyList} = props.ir
  const dataFetchClientAction = props.DataFetchClientAction
  useEffect(() => {
      dataFetchClientAction()
    },
    [dummyList, dataFetchClientAction])
  return (<div/>)
}

const mapStateToProps = (state: RootState) => ({
  ir: state.ir,
})

function mapDispatchToProps(dispatch: any) {
  return bindActionCreators(
    {
      DataFetchClientAction: DataFetch.clientAction,
    },
    dispatch
  )
}

export default connect<AppInitStateProps,
  AppInitDispatchProps,
  {},
  RootState>(
  mapStateToProps,
  mapDispatchToProps,
)(AppInit)
