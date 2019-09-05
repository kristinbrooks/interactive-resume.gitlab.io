import * as React from 'react'
import {useEffect} from 'react'
import {connect} from 'react-redux'
import {bindActionCreators} from 'redux'
import {DataFetch} from '../store/actions/DataFetch'
import {RootState} from '../store/root'

type AppInitDispatchProps = ReturnType<typeof mapDispatchToProps>

type AppInitProps = AppInitDispatchProps

function AppInit(props: AppInitProps) {
  const dataFetchClientAction = props.DataFetchClientAction
  useEffect(() => {
      dataFetchClientAction()
    },
    [dataFetchClientAction])
  return (<div/>)
}

const mapStateToProps = (_: RootState) => ({})

function mapDispatchToProps(dispatch: any) {
  return bindActionCreators(
    {
      DataFetchClientAction: DataFetch.clientAction,
    },
    dispatch
  )
}

export default connect<{},
  AppInitDispatchProps,
  {},
  RootState>(
  mapStateToProps,
  mapDispatchToProps,
)(AppInit)
