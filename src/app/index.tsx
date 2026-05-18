import React from "react";

import { FlatList, StatusBar, StyleSheet, Text, View } from "react-native";

import MusicCard from "../../components/MusicCard";

import { musicData } from "../../data/musicData";

import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../constants/colors";

const index = () => {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        <Text style={styles.heading}>Trending Music</Text>

        <FlatList
          data={musicData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <MusicCard item={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 14,
  },

  heading: {
    color: COLORS.primaryText,
    fontSize: 34,
    fontWeight: "800",
    marginBottom: 20,
  },

  listContent: {
    paddingBottom: 30,
  },
});
