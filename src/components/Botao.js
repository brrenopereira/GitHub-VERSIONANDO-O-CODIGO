import { View, Text, StyleSheet } from "react-native";

export default function Botao({ titulo }) {
  return (
    <View style={styles.botao}>
      <Text style={styles.text}>{titulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center"
  },

  text: {
    color: "white",
    fontWeight: "bold"
  }
});
