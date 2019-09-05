import axios from 'axios'
import parseData from '../util/parseData'

export async function getData(): Promise<{}> {
  axios.defaults.headers.common['Content-Type'] = 'application/json'

  let url
  switch (process.env.NODE_ENV) {
    case 'production':
      url = 'https://interactive-resume-data-chad-woolley.gitlab.io/interactive-resume-data-chad-woolley.yml'
      break
    case 'development':
      url = 'http://localhost:3000/interactive-resume-data-dev-and-test-fixture.yml'
      break
    case 'test':
      url = ''
      break
    default:
      throw new Error(`unexpected NODE_ENV: ${process.env.NODE_ENV}`)
  }
  const {data} = await axios.get(url)
  return parseData(data)
}

