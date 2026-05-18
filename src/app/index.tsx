// app/index.tsx

import React, { useEffect, useMemo, useState } from "react";

import {
  ActivityIndicator,
  FlatList,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import * as MediaLibrary from "expo-media-library";

import { Ionicons } from "@expo/vector-icons";

import { Audio } from "expo-av";
import MusicCard from "../../components/MusicCard";
import { COLORS } from "../../constants/colors";
import { TEXTS } from "../../constants/texts";
type MusicFile = MediaLibrary.Asset;

const Index = () => {
  const [musicFiles, setMusicFiles] = useState<MusicFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [permissionDenied, setPermissionDenied] = useState(false);
  const [progressDuration, setProgressDuration] = useState(0);
  const [sound, setSound] = useState<Audio.Sound | null>(null);

  const [currentPlayingIndex, setCurrentPlayingIndex] = useState<number | null>(
    null,
  );

  const [isPlaying, setIsPlaying] = useState(false);
  const fetchMusicFiles = async () => {
    try {
      setLoading(true);

      const permission = await MediaLibrary.requestPermissionsAsync();

      if (!permission.granted) {
        setPermissionDenied(true);
        return;
      }

      const media = await MediaLibrary.getAssetsAsync({
        mediaType: MediaLibrary.MediaType.audio,
        first: 100,
        sortBy: [["creationTime", false]],
      });

      setMusicFiles(media.assets);
    } catch (error) {
      console.log("Error fetching audio files:", error);
    } finally {
      setLoading(false);
    }
  };
  const setupAudio = async () => {
    await Audio.setAudioModeAsync({
      staysActiveInBackground: true,
      playsInSilentModeIOS: true,
      shouldDuckAndroid: true,
      playThroughEarpieceAndroid: false,
    });
  };

  useEffect(() => {
    setupAudio();
    fetchMusicFiles();
  }, []);
  const totalSongs = useMemo(() => musicFiles.length, [musicFiles]);

  if (permissionDenied) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.permissionContainer}>
          <Ionicons name="lock-closed" size={70} color={COLORS.primary} />

          <Text style={styles.permissionTitle}>Permission Required</Text>

          <Text style={styles.permissionText}>
            Please allow media library access to show your music files.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  const playMusic = async (item: MusicFile, index: number) => {
    try {
      // SAME SONG
      if (sound && currentPlayingIndex === index) {
        const status = await sound.getStatusAsync();

        if (status.isLoaded) {
          // paused hoy to resume
          if (!status.isPlaying) {
            await sound.playAsync();
            setIsPlaying(true);
          }

          return;
        }
      }

      // OLD SONG REMOVE
      if (sound) {
        await sound.unloadAsync();
      }

      // NEW SONG CREATE
      const { sound: newSound } = await Audio.Sound.createAsync(
        { uri: item.uri },
        { shouldPlay: true },
      );

      setSound(newSound);

      setCurrentPlayingIndex(index);

      setIsPlaying(true);

      // LISTENER
      newSound.setOnPlaybackStatusUpdate((status: any) => {
        if (!status.isLoaded) return;

        // progress update
        setProgressDuration(status.positionMillis / 1000);

        // song finished
        if (status.didJustFinish) {
          setIsPlaying(false);

          setCurrentPlayingIndex(null);

          setProgressDuration(0);

          setSound(null);
        }
      });
    } catch (error) {
      console.log("Play Error:", error);
    }
  };

  const pauseMusic = async () => {
    if (!sound) return;

    await sound.pauseAsync();

    setIsPlaying(false);
  };

  useEffect(() => {
    if (!sound) {
      return;
    }
    sound.setOnPlaybackStatusUpdate(async (status: any) => {
      if (status.didJustFinish) {
        setIsPlaying(false);
        setCurrentPlayingIndex(-1);
        setSound(null);
      } else {
        setProgressDuration(status.positionMillis / 1000);
      }
    });

    return () => {
      sound.unloadAsync();
    };
  }, [sound]);

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <StatusBar barStyle="light-content" />

        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />

          <Text style={styles.loadingText}>{TEXTS.index.loading}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>{TEXTS.index.trending}</Text>

            <Text style={styles.subHeading}>
              {totalSongs} {TEXTS.index.songsAvailable}
            </Text>
          </View>

          <TouchableOpacity style={styles.profileButton}>
            <Ionicons name="musical-note" size={20} color={COLORS.background} />
          </TouchableOpacity>
        </View>

        {/* Music List */}
        <FlatList
          data={musicFiles}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <MusicCard
              item={item}
              index={index}
              progressDuration={progressDuration}
              isPlaying={currentPlayingIndex === index && isPlaying}
              onPress={() => {
                if (currentPlayingIndex === index && isPlaying) {
                  pauseMusic();
                } else {
                  playMusic(item, index);
                }
              }}
            />
          )}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0D0D0D",
  },

  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 10,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 34,
    fontWeight: "800",
  },

  subHeading: {
    color: "#8F8F8F",
    marginTop: 6,
    fontSize: 14,
  },

  profileButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  banner: {
    backgroundColor: "#171717",
    borderRadius: 24,
    padding: 20,
    marginBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },

  bannerSubtitle: {
    color: "#A1A1A1",
    marginTop: 5,
  },

  bannerPlay: {
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  listContent: {
    paddingBottom: 120,
  },

  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#FFFFFF",
    marginTop: 12,
    fontSize: 16,
    fontWeight: "600",
  },

  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 30,
  },

  permissionTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "700",
    marginTop: 20,
  },

  permissionText: {
    color: "#A0A0A0",
    fontSize: 15,
    textAlign: "center",
    marginTop: 10,
    lineHeight: 22,
  },
});
