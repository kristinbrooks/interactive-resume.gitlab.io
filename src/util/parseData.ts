import yaml from 'js-yaml'
export default function parseData(yamlString: string): String[] {
  const parsedData = yaml.safeLoad(yamlString)
  return parsedData.dummyList
}