import { Ionicons } from "@expo/vector-icons";

import * as MediaLibrary from "expo-media-library";

import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { COLORS } from "../constants/colors";

import { TEXTS } from "../constants/texts";
import { formatDuration } from "../helpers/formatDuration";

type MusicCardProps = {
  item: MediaLibrary.Asset;

  index: number;

  isPlaying: boolean;

  progressDuration: number;

  onPress: () => void;
};

const MusicCard = ({
  item,
  index,
  isPlaying,
  onPress,
  progressDuration,
}: MusicCardProps) => {
  const totalDuration = item.duration || 0;

  const progressPercentage =
    totalDuration > 0
      ? Math.min((progressDuration / totalDuration) * 100, 100)
      : 0;

  return (
    <TouchableOpacity activeOpacity={0.85} style={styles.card}>
      {/* Top Content */}
      <View style={styles.topContainer}>
        {/* Album */}
        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://unsplash.com/photos/man-in-gray-quarter-sleeved-shirt-singing-hgO1wFPXl3I",
            }}
            style={styles.image}
          />
        </View>

        {/* Song Info */}
        <View style={styles.songInfo}>
          <Text numberOfLines={1} style={styles.songTitle}>
            {item.filename?.replace(/\.[^/.]+$/, "") || "Unknown Song"}
          </Text>

          <Text style={styles.artistName}>
            {TEXTS.index.localAudio} • {formatDuration(totalDuration)}
          </Text>

          <View style={styles.bottomRow}>
            <View style={styles.waveContainer}>
              <Ionicons name="musical-notes" size={16} color={COLORS.primary} />

              <Text style={styles.trackNumber}>
                {TEXTS.index.track}
                {index + 1}
              </Text>
            </View>

            <TouchableOpacity
              onPress={onPress}
              activeOpacity={0.8}
              style={styles.playButton}
            >
              <Ionicons
                name={isPlaying ? "pause" : "play"}
                size={20}
                color={COLORS.background}
              />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Progress */}
      {isPlaying && (
        <View style={styles.progressContainer}>
          <View style={styles.progressRow}>
            <Text style={styles.currentTime}>
              {formatDuration(progressDuration)}
            </Text>

            <Text style={styles.totalTime}>
              {formatDuration(totalDuration)}
            </Text>
          </View>

          <View style={styles.progressBarBackground}>
            <View
              style={[
                styles.progressBarActive,
                {
                  width: `${progressPercentage}%`,
                },
              ]}
            />
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};

export default MusicCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#171717",
    borderRadius: 24,
    padding: 14,
    marginBottom: 16,
  },

  topContainer: {
    flexDirection: "row",
  },

  imageContainer: {
    position: "relative",
  },

  image: {
    width: 88,
    height: 88,
    borderRadius: 22,
    backgroundColor: "#222",
    objectFit: "contain",
  },

  songInfo: {
    flex: 1,
    marginLeft: 16,
    justifyContent: "space-between",
  },

  songTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  artistName: {
    color: "#8B8B8B",
    fontSize: 13,
    marginTop: 6,
  },

  bottomRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  waveContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  trackNumber: {
    color: COLORS.primary,
    marginLeft: 5,
    fontWeight: "600",
    fontSize: 13,
  },

  playButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  progressContainer: {
    marginTop: 16,
  },

  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  currentTime: {
    color: COLORS.primaryText,
    fontSize: 12,
    fontWeight: "600",
  },

  totalTime: {
    color: COLORS.secondaryText,
    fontSize: 12,
    fontWeight: "500",
  },

  progressBarBackground: {
    width: "100%",
    height: 5,
    backgroundColor: COLORS.border,
    borderRadius: 999,
    overflow: "hidden",
  },

  progressBarActive: {
    height: "100%",
    backgroundColor: COLORS.primary,
    borderRadius: 999,
  },
});
