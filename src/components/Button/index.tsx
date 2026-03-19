import { TouchableOpacity, Text } from 'react-native'
import { styles } from './styles'

export function Button() {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={1}>
      <Text style={styles.title}>Adicionar</Text>
    </TouchableOpacity>
  )
}
