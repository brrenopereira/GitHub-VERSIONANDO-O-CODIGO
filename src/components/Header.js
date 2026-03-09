import { View, Text, StyleSheet } from "react-native";

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Meu Aplicativo</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "black",
    padding: 20,
    alignItems: "center"
  },
  text: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold"
  }
});
