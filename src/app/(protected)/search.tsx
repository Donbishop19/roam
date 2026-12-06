import { SymbolView } from "expo-symbols";
import { router, useLocalSearchParams } from "expo-router";
import { useMemo, useState } from "react";
import {
  Keyboard,
  ScrollView,
  StyleSheet,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { FeedbackPressable } from "@/components/feedback-pressable";
import { StayPhoto } from "@/components/stay-photo";
import { ThemedText } from "@/components/themed-text";
import { type Stay } from "@/data/stays";
import { colors, radius, spacing } from "@/theme";
import { searchStays } from "@/utils/search-stays";

const quickFilters = ["Cabins", "Under $300", "Pet Friendly", "Quiet"];

export default function SearchScreen() {
  const { query: routeQuery } = useLocalSearchParams<{ query?: string | string[] }>();
  const initialQuery = Array.isArray(routeQuery)
    ? routeQuery[0] ?? ""
    : routeQuery ?? "";
  return <SearchContent key={initialQuery} initialQuery={initialQuery} />;
}

function SearchContent({ initialQuery }: { initialQuery: string }) {
  const [query, setQuery] = useState(initialQuery);
  const results = useMemo(() => searchStays(query), [query]);

  const toggleFilter = (filter: string) => {
    setQuery((current) => {
      const currentIndex = current.toLowerCase().indexOf(filter.toLowerCase());
      if (currentIndex >= 0) {
        return `${current.slice(0, currentIndex)}${current.slice(
          currentIndex + filter.length,
        )}`
          .replace(/\s+/g, " ")
          .trim();
      }
      return `${current.trim()} ${filter}`.trim();
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.searchHeader}>
          <FeedbackPressable
            accessibilityRole="button"
            accessibilityLabel="Back to home"
            onPress={() => router.navigate("/home")}
            style={styles.backButton}
          >
            <SymbolView
              name={{ ios: "chevron.left", android: "arrow_back", web: "arrow_back" }}
              size={24}
              tintColor={colors.ink}
            />
          </FeedbackPressable>
          <View style={styles.searchField}>
            <SymbolView
              name={{ ios: "magnifyingglass", android: "search", web: "search" }}
              size={25}
              tintColor={colors.ink}
            />
            <TextInput
              accessibilityLabel="Search stays"
              autoCapitalize="sentences"
              onChangeText={setQuery}
              onSubmitEditing={() => Keyboard.dismiss()}
              placeholder="Describe your next stay"
              placeholderTextColor={colors.muted}
              returnKeyType="search"
              selectionColor={colors.ink}
              style={styles.searchInput}
              value={query}
            />
          </View>
        </View>

        <ScrollView
          horizontal
          contentContainerStyle={styles.filters}
          showsHorizontalScrollIndicator={false}
        >
          {quickFilters.map((filter) => {
            const active = query.toLowerCase().includes(filter.toLowerCase());
            return (
              <FeedbackPressable
                key={filter}
                accessibilityRole="button"
                accessibilityLabel={`${active ? "Remove" : "Add"} ${filter} filter`}
                accessibilityState={{ selected: active }}
                onPress={() => toggleFilter(filter)}
                contentStyle={[
                  styles.filterChip,
                  active && styles.filterChipActive,
                ]}
              >
                <ThemedText
                  variant="subhead"
                  style={[styles.filterText, active && styles.filterTextActive]}
                >
                  {filter}
                </ThemedText>
              </FeedbackPressable>
            );
          })}
        </ScrollView>

        <View style={styles.resultsHeader}>
          <ThemedText variant="headline">
            {results.length} {results.length === 1 ? "stay" : "stays"}
          </ThemedText>
          <View style={styles.sortLabel}>
            <ThemedText variant="subhead" style={styles.sortText}>
              Best match
            </ThemedText>
            <SymbolView
              name={{ ios: "chevron.down", android: "keyboard_arrow_down", web: "keyboard_arrow_down" }}
              size={18}
              tintColor={colors.ink}
            />
          </View>
        </View>

        {results.length > 0 ? (
          <View style={styles.resultList}>
            {results.map((stay) => (
              <SearchResult key={stay.id} stay={stay} />
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <SymbolView
                name={{ ios: "magnifyingglass", android: "search", web: "search" }}
                size={30}
                tintColor={colors.ink}
              />
            </View>
            <ThemedText variant="title" style={styles.emptyTitle}>
              No stays found
            </ThemedText>
            <ThemedText variant="subhead" style={styles.emptyCopy}>
              Try different words or remove a filter to see more places.
            </ThemedText>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function SearchResult({ stay }: { stay: Stay }) {
  return (
    <View style={styles.resultRow}>
      <View style={styles.resultImage}>
        <StayPhoto
          imageUrl={stay.imageUrl}
          accessibilityLabel={`${stay.title} property photo`}
        />
      </View>
      <View style={styles.resultDetails}>
        <ThemedText variant="headline" numberOfLines={2} style={styles.resultTitle}>
          {stay.title}
        </ThemedText>
        <View style={styles.detailLine}>
          <SymbolView
            name={{ ios: "location.fill", android: "location_on", web: "location_on" }}
            size={16}
            tintColor={colors.muted}
          />
          <ThemedText variant="subhead" numberOfLines={1}>
            {stay.location}
          </ThemedText>
        </View>
        <View style={styles.detailLine}>
          <SymbolView
            name={{ ios: "star.fill", android: "star", web: "star" }}
            size={17}
            tintColor={colors.accent}
          />
          <ThemedText variant="subhead" style={styles.ratingCopy}>
            {stay.rating.toFixed(1)} ({stay.reviewCount})
          </ThemedText>
        </View>
        <View style={styles.amenities}>
          {stay.amenities.slice(0, 2).map((amenity) => (
            <View key={amenity} style={styles.amenity}>
              <ThemedText variant="caption" style={styles.amenityText}>
                {amenity}
              </ThemedText>
            </View>
          ))}
        </View>
        <ThemedText variant="headline" style={styles.price}>
          ${stay.nightlyPrice}
          <ThemedText variant="subhead" style={styles.priceUnit}>
            {" "}
            / night
          </ThemedText>
        </ThemedText>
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
    paddingTop: spacing[4],
    paddingBottom: spacing[10],
    gap: spacing[4],
  },
  searchHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
  },
  backButton: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  searchField: {
    minHeight: 52,
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[3],
    paddingHorizontal: spacing[4],
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  searchInput: {
    flex: 1,
    minWidth: 0,
    paddingVertical: spacing[3],
    color: colors.ink,
    fontFamily: "PlusJakartaSans-Medium",
    fontSize: 15,
  },
  filters: {
    gap: spacing[2],
  },
  filterChip: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: spacing[4],
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  filterChipActive: {
    backgroundColor: colors.purple,
  },
  filterText: {
    color: colors.ink,
  },
  filterTextActive: {
    color: colors.ink,
  },
  resultsHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: spacing[2],
  },
  sortLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  sortText: {
    color: colors.ink,
  },
  resultList: {
    gap: spacing[4],
  },
  resultRow: {
    flexDirection: "row",
    alignItems: "stretch",
    gap: spacing[3],
    paddingBottom: spacing[4],
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  resultImage: {
    width: "38%",
    minHeight: 168,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surfaceStrong,
  },
  resultDetails: {
    flex: 1,
    justifyContent: "center",
    gap: spacing[2],
  },
  resultTitle: {
    color: colors.ink,
  },
  detailLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing[1],
  },
  ratingCopy: {
    color: colors.ink,
  },
  amenities: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing[1],
  },
  amenity: {
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderRadius: radius.full,
    backgroundColor: colors.surface,
  },
  amenityText: {
    color: colors.ink,
  },
  price: {
    color: colors.ink,
  },
  priceUnit: {
    color: colors.muted,
  },
  emptyState: {
    alignItems: "center",
    paddingHorizontal: spacing[6],
    paddingTop: spacing[12],
    gap: spacing[3],
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  emptyTitle: {
    textAlign: "center",
  },
  emptyCopy: {
    textAlign: "center",
  },
});
