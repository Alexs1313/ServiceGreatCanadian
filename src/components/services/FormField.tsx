import React from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';

import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type FormFieldProps = {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  multiline?: boolean;
};

export function FormField({
  label,
  placeholder,
  value,
  onChangeText,
  multiline = false,
}: FormFieldProps) {
  return (
    <View style={styles.FormFieldFacetChassis}>
      <Text style={styles.FormFieldLabelFiligree}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#3a3838"
        multiline={multiline}
        style={[
          styles.FormFieldInput,
          multiline && styles.FormFieldInputMultiline,
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  FormFieldFacetChassis: {
    gap: 5,
  },
  FormFieldLabelFiligree: {
    color: colors.body,
    fontFamily: fonts.sansSemiBold,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.6,
    textTransform: 'uppercase',
  },
  FormFieldInput: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 10,
    borderWidth: 1,
    color: colors.cream,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    paddingHorizontal: 15,
    paddingVertical: 12,
  },
  FormFieldInputMultiline: {
    minHeight: 60,
    paddingTop: 12,
    textAlignVertical: 'top',
  },
});
