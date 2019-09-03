import yaml from 'js-yaml'

export default function parseData(yamlString: string): String[] {
  return yaml.safeLoad(yamlString)
}