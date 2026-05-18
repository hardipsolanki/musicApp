import React, { useState } from "react";

import {
    ImageBackground,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "../constants/colors";

interface MusicPlayerCardProps {
  title: string;
  artist: string;
  image: string;
  searches: string;
}

const MusicPlayerCard = ({
  title,
  artist,
  image,
  searches,
}: MusicPlayerCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <ImageBackground
      source={{ uri: image }}
      style={styles.container}
      imageStyle={styles.image}
    >
      <View style={styles.overlay} />

      <View style={styles.bottomContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>{title}</Text>

          <Text style={styles.artist}>{artist}</Text>

          <Text style={styles.searches}>{searches}</Text>
        </View>

        <Pressable
          style={styles.playButton}
          onPress={() => setIsPlaying(!isPlaying)}
        >
          <Ionicons
            name={isPlaying ? "pause" : "play"}
            size={28}
            color={COLORS.primaryText}
          />
        </Pressable>
      </View>
    </ImageBackground>
  );
};

export default MusicPlayerCard;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },

  image: {
    borderRadius: 32,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 32,
  },

  bottomContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 30,
  },

  title: {
    color: COLORS.primaryText,
    fontSize: 34,
    fontWeight: "800",
  },

  artist: {
    color: COLORS.primaryText,
    fontSize: 17,
    marginTop: 4,
  },

  searches: {
    color: COLORS.secondaryText,
    fontSize: 13,
    marginTop: 12,
  },

  playButton: {
    width: 72,
    height: 72,
    borderRadius: 999,
    backgroundColor: COLORS.playButton,
    justifyContent: "center",
    alignItems: "center",
  },
});
