import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import ForgeButton from '@/components/ForgeButton';
import GlassCard from '@/components/GlassCard';
import Screen from '@/components/Screen';
import { Colors, Radii, Spacing, Typography } from '@/constants/theme';
import { useStore } from '@/store/useStore';

export default function GroupSetupScreen() {
  const members = useStore((s) => s.members);
  const addMember = useStore((s) => s.addMember);
  const removeMember = useStore((s) => s.removeMember);
  const setMemberPhoto = useStore((s) => s.setMemberPhoto);
  const [name, setName] = useState('');

  const onAdd = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    addMember(trimmed);
    setName('');
  };

  const onPickPhoto = async (memberId: string) => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return;
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.6,
    });
    if (!result.canceled && result.assets[0]) {
      setMemberPhoto(memberId, result.assets[0].uri);
    }
  };

  const onContinue = () => {
    if (members.length === 0) return;
    router.push('/preferences');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <Screen style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>STEP 2 OF 3</Text>
          <Text style={styles.title}>Who's coming{'\n'}on the crawl?</Text>
          <Text style={styles.subtitle}>Add everyone in the group, then snap or pick a photo for each.</Text>
        </View>

        <View style={styles.addRow}>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="First name"
            placeholderTextColor={Colors.steelLight}
            style={styles.input}
            onSubmitEditing={onAdd}
            returnKeyType="done"
          />
          <Pressable style={styles.addBtn} onPress={onAdd}>
            <FontAwesome5 name="plus" size={16} color={Colors.charcoalDeep} />
          </Pressable>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 140 }}>
          {members.map((m) => (
            <GlassCard key={m.id} style={styles.memberCard}>
              <View style={styles.memberRow}>
                <Pressable onPress={() => onPickPhoto(m.id)} style={styles.avatarPicker}>
                  {m.photoUri ? (
                    <Image source={{ uri: m.photoUri }} style={styles.avatarImg} />
                  ) : (
                    <FontAwesome5 name="camera" size={18} color={Colors.steelLight} />
                  )}
                </Pressable>
                <Text style={styles.memberName}>{m.name}</Text>
                <Pressable onPress={() => removeMember(m.id)}>
                  <FontAwesome5 name="times" size={18} color={Colors.steelLight} />
                </Pressable>
              </View>
            </GlassCard>
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <ForgeButton title="Next: Night preferences" onPress={onContinue} disabled={members.length === 0} />
        </View>
      </Screen>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: 70, paddingHorizontal: Spacing.lg },
  header: { marginBottom: Spacing.lg },
  eyebrow: { ...Typography.label, marginBottom: Spacing.sm },
  title: { ...Typography.h1, marginBottom: Spacing.sm },
  subtitle: { ...Typography.body, color: Colors.steelLight },
  addRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  input: {
    flex: 1,
    backgroundColor: Colors.glass,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderRadius: Radii.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 14,
    color: Colors.white,
    fontSize: 16,
  },
  addBtn: {
    width: 50,
    height: 50,
    borderRadius: Radii.md,
    backgroundColor: Colors.moltenAmber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  memberCard: { marginBottom: Spacing.sm },
  memberRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  avatarPicker: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.glass,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImg: { width: 44, height: 44, borderRadius: 22 },
  memberName: { ...Typography.h3, flex: 1 },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
