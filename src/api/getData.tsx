import axios from 'axios'
import parseData from '../util/parseData'

export async function getData(): Promise<{}> {
  axios.defaults.baseURL = 'https://interactive-resume-data-chad-woolley.gitlab.io'
  axios.defaults.headers.common['Content-Type'] = 'application/json'

  const {data} = await axios.get('interactive-resume-data-chad-woolley.yml')
  console.log(data)
  const list = parseData(data)
  console.log(list)
  return list
}

