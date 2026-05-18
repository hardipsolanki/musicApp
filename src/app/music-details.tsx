import React from "react";

import { StatusBar, StyleSheet } from "react-native";

import { useLocalSearchParams } from "expo-router";

import MusicPlayerCard from "../../components/MusicPlayerCard";

import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "../../constants/colors";

const MusicDetailsScreen = () => {
  const params = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <MusicPlayerCard
        title={String(params.title)}
        artist={String(params.artist)}
        image={String(params.image)}
        searches={String(params.searches)}
      />
    </SafeAreaView>
  );
};

export default MusicDetailsScreen;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 16,
  },
});
