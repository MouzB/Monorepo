import { useEffect, useState } from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

export default function HomeScreen() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1337/api/articles")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Articles</Text>

      <FlatList
        data={articles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.article}>
            <Text style={styles.articleTitle}>{item.attributes.title}</Text>
            <Text>{item.attributes.description}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },
  article: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  articleTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
