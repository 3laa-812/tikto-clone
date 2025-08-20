import { useState, useRef } from "react";
import { FlatList, RefreshControl } from "react-native";

import VideoCard from "./VideoCard";
const mockVideos = [
  {
    id: "1",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    title: "Cool Surfing Clip",
    username: "@alex",
    likes: 120,
  },
  {
    id: "2",
    url: "https://www.w3schools.com/html/movie.mp4",
    title: "Street Dance Vibes",
    username: "@jane",
    likes: 85,
  },
];

export default function FeedList() {
  const [refreshing, setRefreshing] = useState(false);
  const viewableIndex = useRef(0);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000); // mock refresh
  };

  return (
    <FlatList
      data={mockVideos}
      keyExtractor={(item) => item.id}
      renderItem={({ item, index }) => (
        <VideoCard video={item} isActive={index === viewableIndex.current} />
      )}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      onViewableItemsChanged={({ viewableItems }) => {
        if (viewableItems.length > 0) {
          viewableIndex.current = viewableItems[0].index ?? 0;
        }
      }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
}
