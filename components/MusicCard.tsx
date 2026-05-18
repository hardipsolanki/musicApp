import React from "react";

import { Image, Pressable, StyleSheet, Text, View } from "react-native";

import { useRouter } from "expo-router";

import { Song } from "../types/music";

import { COLORS } from "../constants/colors";

interface MusicCardProps {
  item: Song;
}

const MusicCard = ({ item }: MusicCardProps) => {
  const router = useRouter();

  const handleNavigate = () => {
    router.push({
      pathname: "/music-details",

      params: {
        title: item.title,
        artist: item.artist,
        image: item.image,
        searches: item.searches,
      },
    });
  };

  return (
    <Pressable style={styles.card} onPress={handleNavigate}>
      <View style={styles.container}>
        <Image
          source={{ uri: item.image }}
          style={{ width: 100, height: 100 }}
        />
        <View style={styles.overlay} />

        <View style={styles.bottomContent}>
          <View>
            <Text style={styles.title}>{item.title}</Text>

            <Text style={styles.artist}>{item.artist}</Text>

            <Text style={styles.searches}>{item.searches}</Text>
          </View>
        </View>
      </View>
      {/* <Image source={{ uri: item.image }} style={styles.image} /> */}
    </Pressable>
  );
};

export default MusicCard;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 16,
    // justifyContent: "space-between",
    // flex: 1,
    // justifyContent: "flex-end",
    // alignItems: "center",
  },
  card: {
    // height: 360,
    // flex: 1,
    // flexDirection: "column",
    borderRadius: 30,
    overflow: "hidden",
    marginBottom: 24,
    backgroundColor: COLORS.card,
  },

  image: {
    width: "10%",
    height: "10%",
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: COLORS.overlay,
  },

  bottomContent: {
    // position: "absolute",
    // bottom: 22,
    // left: 20,
    // right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: COLORS.primaryText,
    fontSize: 18,
    fontWeight: "700",
  },

  artist: {
    color: COLORS.primaryText,
    fontSize: 16,
    marginTop: 4,
  },

  searches: {
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 10,
  },
});
