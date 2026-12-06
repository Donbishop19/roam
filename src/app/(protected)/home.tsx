import { Image } from "expo-image";
import { SymbolView } from "expo-symbols";
import { useUser } from "@clerk/expo";
import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FeedbackPressable } from "@/components/feedback-pressable";
import { StayPhoto } from "@/components/stay-photo";
import { ThemedText } from "@/components/themed-text";
import { Wordmark } from "@/components/wordmark";
import { stays, type Stay } from "@/data/stays";
import { colors, radius, shadows, spacing } from "@/theme";

const categories = [
  {
    label: "All Stays",
    query: "",
    icon: { ios: "house.fill", android: "home", web: "home" },
  },
  {
    label: "Cabins",
    query: "Cabins",
    icon: { ios: "tree.fill", android: "forest", web: "forest" },
  },
  {
    label: "Beach",
    query: "Beach",
    icon: { ios: "water.waves", android: "water", web: "water" },
  },
  {
    label: "City",
    query: "City",
    icon: { ios: "building.2.fill", android: "location_city", web: "location_city" },
  },
  {
    label: "Villas",
    query: "Villas",
    icon: { ios: "sun.max.fill", android: "villa", web: "villa" },
  },
] as const;

export default function HomeScreen() {
  const { user } = useUser();
  const [selectedCategory, setSelectedCategory] = useState("All Stays");
  const [query, setQuery] = useState("");
  const [avatarFailed, setAvatarFailed] = useState(false);

  const openSearch = (searchQuery: string) => {
    router.push({
      pathname: "/search",
      params: { query: searchQuery.trim() },
    });
  };

  const avatarInitial =
    user?.firstName?.[0]?.toUpperCase() ??
    user?.primaryEmailAddress?.emailAddress[0]?.toUpperCase() ??
    "R";

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Wordmark />
          <FeedbackPressable
            accessibilityRole="button"
            accessibilityLabel="View profile"
            onPress={() => router.navigate("/profile")}
            style={styles.avatarPressable}
            contentStyle={styles.avatar}
          >
            {user?.imageUrl && !avatarFailed ? (
              <Image
                source={{ uri: user.imageUrl }}
                contentFit="cover"
                accessibilityLabel="Profile"
                onError={() => setAvatarFailed(true)}
                style={StyleSheet.absoluteFill}
              />
            ) : (
              <ThemedText variant="headline" style={styles.avatarInitial}>
                {avatarInitial}
              </ThemedText>
            )}
          </FeedbackPressable>
        </View>

        <ThemedText variant="headline" style={styles.greeting}>
          Hey, {user?.firstName ?? "traveler"} 👋
        </ThemedText>

        <View style={styles.hero}>
          <ThemedText variant="display" style={styles.heroTitle}>
            Find your{"\n"}next stay
          </ThemedText>
          <FeedbackPressable
            accessibilityRole="button"
            accessibilityLabel="Open stay search"
            onPress={() => openSearch(query)}
            style={styles.searchIconTile}
          >
            <SymbolView
              name={{ ios: "magnifyingglass", android: "search", web: "search" }}
              size={34}
              tintColor={colors.ink}
            />
          </FeedbackPressable>
        </View>

        <View style={styles.prompt}>
          <SymbolView
            name={{ ios: "sparkles", android: "auto_awesome", web: "auto_awesome" }}
            size={22}
            tintColor={colors.ink}
          />
          <TextInput
            accessibilityLabel="Describe the stay you're looking for"
            autoCapitalize="sentences"
            onChangeText={setQuery}
            onSubmitEditing={() => openSearch(query)}
            placeholder="quiet pet friendly cabin with hot tub"
            placeholderTextColor={colors.ink}
            returnKeyType="search"
            selectionColor={colors.ink}
            style={styles.promptInput}
            value={query}
          />
          <FeedbackPressable
            accessibilityRole="button"
            accessibilityLabel="Search stays"
            onPress={() => openSearch(query)}
            style={styles.promptAction}
          >
            <SymbolView
              name={{ ios: "arrow.up.right", android: "arrow_outward", web: "arrow_outward" }}
              size={24}
              tintColor={colors.ink}
            />
          </FeedbackPressable>
        </View>

        <View style={styles.categories}>
          {categories.map((category) => {
            const selected = category.label === selectedCategory;

            return (
              <FeedbackPressable
                key={category.label}
                accessibilityRole="button"
                accessibilityLabel={category.label}
                accessibilityState={{ selected }}
                onPress={() => {
                  setSelectedCategory(category.label);
                  openSearch(category.query);
                }}
                style={styles.categoryPressable}
                contentStyle={[
                  styles.category,
                  selected && styles.categorySelected,
                ]}
              >
                <SymbolView
                  name={category.icon}
                  size={21}
                  tintColor={colors.ink}
                />
                <ThemedText variant="subhead" style={styles.categoryText}>
                  {category.label}
                </ThemedText>
              </FeedbackPressable>
            );
          })}
        </View>

        {stays.slice(0, 3).map((stay) => (
          <FeaturedStayCard key={stay.id} stay={stay} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

function FeaturedStayCard({ stay }: { stay: Stay }) {
  return (
    <View style={styles.stayCard}>
      <StayPhoto
        imageUrl={stay.imageUrl}
        accessibilityLabel={`${stay.title} property photo`}
      />

      <View style={styles.rating}>
        <SymbolView
          name={{ ios: "star.fill", android: "star", web: "star" }}
          size={18}
          tintColor={colors.ink}
        />
        <ThemedText variant="headline" style={styles.ratingText}>
          {stay.rating.toFixed(1)}
        </ThemedText>
      </View>

      <View style={styles.stayCaption}>
        <View style={styles.location}>
          <SymbolView
            name={{ ios: "location.fill", android: "location_on", web: "location_on" }}
            size={18}
            tintColor={colors.background}
          />
          <ThemedText variant="subhead" style={styles.locationText}>
            {stay.location}
          </ThemedText>
        </View>
        <View style={styles.stayTitleRow}>
          <ThemedText variant="title" style={styles.stayTitle}>
            {stay.title}
          </ThemedText>
          <View style={styles.stayAction}>
            <SymbolView
              name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }}
              size={26}
              tintColor={colors.ink}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },
  content: {
    paddingHorizontal: spacing[5],
    paddingTop: spacing[3],
    paddingBottom: spacing[10],
    gap: spacing[4],
  },
  header: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  avatarPressable: {
    width: 58,
    height: 58,
    borderRadius: radius.full,
    overflow: "hidden",
  },
  avatar: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  avatarInitial: {
    color: colors.ink,
  },
  greeting: {
    color: colors.muted,
    marginTop: spacing[2],
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    marginTop: -spacing[3],
  },
  heroTitle: {
    flex: 1,
  },
  searchIconTile: {
    width: 64,
    height: 72,
    borderRadius: radius.xl,
    backgroundColor: colors.surface,
    alignItems: "center",
    justifyContent: "center",
  },
  prompt: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingLeft: spacing[4],
    paddingRight: spacing[2],
    borderRadius: radius.xl,
    backgroundColor: colors.purple,
  },
  promptInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: spacing[3],
    color: colors.ink,
    fontFamily: "PlusJakartaSans-Medium",
    fontSize: 14,
  },
  promptAction: {
    width: 46,
    height: 46,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[2],
    marginTop: spacing[1],
  },
  categoryPressable: {
    minHeight: 48,
    borderRadius: radius.full,
    overflow: "hidden",
  },
  category: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
    paddingHorizontal: spacing[4],
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  categorySelected: {
    backgroundColor: colors.accent,
  },
  categoryText: {
    color: colors.ink,
  },
  stayCard: {
    width: "100%",
    aspectRatio: 1.15,
    borderRadius: radius.xl,
    overflow: "hidden",
    backgroundColor: colors.surfaceStrong,
    boxShadow: shadows.card,
    marginTop: spacing[2],
  },
  rating: {
    position: "absolute",
    top: spacing[3],
    right: spacing[3],
    minHeight: 40,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
    paddingHorizontal: spacing[3],
    borderRadius: radius.full,
    backgroundColor: colors.background,
  },
  ratingText: {
    color: colors.ink,
  },
  stayCaption: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    gap: spacing[2],
    padding: spacing[4],
    backgroundColor: colors.overlay,
  },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  locationText: {
    color: colors.background,
  },
  stayTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[2],
  },
  stayTitle: {
    flex: 1,
    color: colors.background,
  },
  stayAction: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});
