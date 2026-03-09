import { View, StyleSheet } from "react-native";

import Header from "../components/Header";
import Footer from "../components/Footer";
import Botao from "../components/Botao";

export default function Index() {
  return (
    <View style={styles.container}>
      <Header />
      <Botao titulo="Clique aqui" />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  }
});
