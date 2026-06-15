import React from 'react';
import {StyleSheet, Text, View} from 'react-native';

import {PASS_NOTES} from '../../data/passNotes';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

export function PassNotes() {
  return (
    <View style={styles.PassNotesFacetChassis}>
      <Text style={styles.PassNotesTitleFiligree}>Pass Notes</Text>
      {PASS_NOTES.map(note => (
        <View key={note} style={styles.PassNotesRowLintel}>
          <View style={styles.PassNotesBulletSigil} />
          <Text style={styles.PassNotesBodyFiligree}>{note}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  PassNotesFacetChassis: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 16,
    borderWidth: 1,
    gap: 10,
    paddingBottom: 27,
    paddingHorizontal: 19,
    paddingTop: 17,
  },
  PassNotesTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifSemiBold,
    fontSize: 16,
    fontWeight: '600',
  },
  PassNotesRowLintel: {
    flexDirection: 'row',
    gap: 10,
    paddingTop: 4,
  },
  PassNotesBulletSigil: {
    backgroundColor: colors.goldMuted,
    borderRadius: 3,
    height: 6,
    marginTop: 5,
    width: 6,
  },
  PassNotesBodyFiligree: {
    color: colors.body,
    flex: 1,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 19.5,
  },
});
