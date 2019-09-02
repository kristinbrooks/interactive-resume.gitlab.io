import axios from 'axios'

export async function getData(): Promise<{}> {
  axios.defaults.baseURL = 'https://interactive-resume-data-chad-woolley.gitlab.io'
  axios.defaults.headers.common['Content-Type'] = 'application/json'

  const {data} = await axios.get('interactive-resume-data-chad-woolley.yml')
  return data
}

