import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useState } from "react";
import { Dimensions, Text, View } from "react-native";
import ActionButton from "./ActionButton";

export default function VideoCard({ video, isActive }: any) {
  const player = useVideoPlayer(video.url, (vp) => {
    vp.loop = true;
    if (isActive) {
      vp.play();
    } else {
      vp.pause();
    }
  });

  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);

  // Adjust playback when visibility changes
  useEffect(() => {
    if (isActive) {
      player.play();
    } else {
      player.pause();
    }
  }, [isActive]);

  const toggleLike = () => {
    setLiked(!liked);
    setLikes((prev: number) => prev + (liked ? -1 : 1));
  };

  return (
    <View className="flex-1 bg-black">
      <VideoView
        player={player}
        style={{
          width: Dimensions.get("window").width,
          height: Dimensions.get("window").height,
        }}
      />
      {/* Overlay */}
      <View className="absolute bottom-20 left-4 w-3/4">
        <Text className="text-white text-lg font-bold">{video.username}</Text>
        <Text className="text-white text-base mt-1">{video.title}</Text>
      </View>

      {/* Right side actions */}
      <View className="absolute bottom-32 right-4 items-center space-y-6">
        <ActionButton
          icon={liked ? "❤️" : "🤍"}
          label={likes.toString()}
          onPress={toggleLike}
        />
        <ActionButton icon="💬" label="12" onPress={() => {}} />
        <ActionButton icon="🔗" label="Share" onPress={() => {}} />
      </View>
    </View>
  );
}
