import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { getVenueById } from '@/data/venues';

export default function VenueDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const venue = getVenueById(id);

  if (!venue) {
    return (
      <Screen style={styles.center}>
        <Text style={styles.notFound}>Venue not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <FontAwesome5 name="arrow-left" size={16} color={Colors.white} />
        </Pressable>
        <Text style={styles.heroPrice}>{venue.priceTier}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.name}>{venue.name}</Text>
        <Text style={styles.address}>{venue.address}</Text>

        <View style={styles.tagsRow}>
          {venue.tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        <GlassCard style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.blurb}>{venue.blurb}</Text>
        </GlassCard>

        <GlassCard style={styles.section}>
          <Text style={styles.sectionTitle}>Details</Text>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Budget tier</Text>
            <Text style={styles.detailValue}>{venue.budgetTier}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Price</Text>
            <Text style={styles.detailValue}>{venue.priceTier}</Text>
          </View>
        </GlassCard>

        <Text style={styles.apiNote}>
          Live photos, ratings, reviews & opening hours pull from Google Places once an API key is configured.
        </Text>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: { alignItems: 'center', justifyContent: 'center' },
  notFound: { ...Typography.body, color: Colors.steelLight },
  hero: {
    height: 90,
    paddingTop: 50,
    paddingHorizontal: Spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPrice: { ...Typography.h3, color: Colors.moltenAmber },
  content: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl, gap: Spacing.md },
  name: { ...Typography.h1, fontSize: 28 },
  address: { ...Typography.caption, marginBottom: Spacing.sm },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.sm },
  tag: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radii.pill,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  tagText: { color: Colors.moltenAmber, fontSize: 12, fontWeight: '700' },
  section: { gap: Spacing.sm },
  sectionTitle: { ...Typography.h3 },
  blurb: { ...Typography.body, color: Colors.steelLight, lineHeight: 22 },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between' },
  detailLabel: { ...Typography.caption },
  detailValue: { color: Colors.white, fontWeight: '700' },
  apiNote: { ...Typography.caption, textAlign: 'center', marginTop: Spacing.sm },
});
