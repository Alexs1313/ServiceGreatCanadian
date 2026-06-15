import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';

import type {ChatMessage} from '../../data/assistant';
import {QUICK_PROMPTS} from '../../data/assistant';
import {colors} from '../../constants/theme';
import {fonts} from '../../constants/theme';

type AssistantPanelProps = {
  messages: ChatMessage[];
  onQuickPrompt: (prompt: string) => void;
};

export function AssistantPanel({messages, onQuickPrompt}: AssistantPanelProps) {
  return (
    <View style={styles.AssistantPanelFacetChassis}>
      <Text style={styles.AssistantPanelTitleFiligree}>Assistant Chat</Text>
      <Text style={styles.AssistantPanelDescription}>
        Send quick questions and receive helpful answers for your visit.
      </Text>

      <ScrollView
        style={styles.AssistantPanelChatScroll}
        contentContainerStyle={styles.AssistantPanelChatContent}
        showsVerticalScrollIndicator={false}>
        {messages.map(message => (
          <View
            key={message.id}
            style={[
              styles.AssistantPanelMessageRow,
              message.role === 'user' && styles.AssistantPanelMessageRowUser,
            ]}>
            {message.role === 'assistant' && (
              <View style={styles.AssistantPanelAvatarEnclave}>
                <Text style={styles.AssistantPanelAvatarSigil}>🎧</Text>
              </View>
            )}
            <View
              style={[
                styles.AssistantPanelBubble,
                message.role === 'user'
                  ? styles.AssistantPanelBubbleUser
                  : styles.AssistantPanelBubbleAssistant,
              ]}>
              <Text
                style={[
                  styles.AssistantPanelBubbleFiligree,
                  message.role === 'user' &&
                    styles.AssistantPanelBubbleUserFiligree,
                ]}>
                {message.text}
              </Text>
            </View>
          </View>
        ))}
      </ScrollView>

      <View style={styles.AssistantPanelQuickEnclave}>
        <View style={styles.AssistantPanelDivider} />
        <View style={styles.AssistantPanelQuickRow}>
          {QUICK_PROMPTS.map(prompt => (
            <Pressable
              key={prompt}
              onPress={() => onQuickPrompt(prompt)}
              style={styles.AssistantPanelQuickChip}>
              <Text style={styles.AssistantPanelQuickFiligree}>{prompt}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  AssistantPanelFacetChassis: {
    flex: 1,
    gap: 10,
    minHeight: 420,
  },
  AssistantPanelTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 18,
    fontWeight: '700',
  },
  AssistantPanelDescription: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 14,
    lineHeight: 22,
  },
  AssistantPanelChatScroll: {
    flex: 1,
  },
  AssistantPanelChatContent: {
    gap: 10,
    paddingVertical: 4,
  },
  AssistantPanelMessageRow: {
    flexDirection: 'row',
    gap: 8,
  },
  AssistantPanelMessageRowUser: {
    justifyContent: 'flex-end',
  },
  AssistantPanelAvatarEnclave: {
    alignItems: 'center',
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 13,
    borderWidth: 1,
    height: 26,
    justifyContent: 'center',
    width: 26,
  },
  AssistantPanelAvatarSigil: {
    fontSize: 12,
  },
  AssistantPanelBubble: {
    borderRadius: 16,
    maxWidth: '78%',
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  AssistantPanelBubbleAssistant: {
    backgroundColor: colors.card,
    borderBottomLeftRadius: 4,
    borderColor: colors.border,
    borderWidth: 1,
  },
  AssistantPanelBubbleUser: {
    backgroundColor: colors.gold,
    borderBottomRightRadius: 4,
  },
  AssistantPanelBubbleFiligree: {
    color: '#f0e8d8',
    fontFamily: fonts.sansRegular,
    fontSize: 12,
    lineHeight: 18,
  },
  AssistantPanelBubbleUserFiligree: {
    color: colors.buttonText,
  },
  AssistantPanelQuickEnclave: {
    gap: 10,
    paddingTop: 4,
  },
  AssistantPanelDivider: {
    backgroundColor: colors.border,
    height: 1,
  },
  AssistantPanelQuickRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  AssistantPanelQuickChip: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderRadius: 18,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  AssistantPanelQuickFiligree: {
    color: colors.cream,
    fontFamily: fonts.sansMedium,
    fontSize: 12,
    fontWeight: '500',
  },
});
