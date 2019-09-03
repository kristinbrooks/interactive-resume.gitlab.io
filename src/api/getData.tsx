import axios from 'axios'
import parseData from '../util/parseData'

export async function getData(): Promise<{}> {
  axios.defaults.headers.common['Content-Type'] = 'application/json'

  const {data} = await axios.get('https://interactive-resume-data-chad-woolley.gitlab.io/interactive-resume-data-chad-woolley.yml')
  return parseData(data)
}

