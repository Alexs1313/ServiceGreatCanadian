import React, {useState} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';

import {AssistantPanel} from '../components/services/AssistantPanel';
import {ParkingPanel} from '../components/services/ParkingPanel';
import {
  SegmentTabs,
  type ServicesSegment,
} from '../components/services/SegmentTabs';
import {ServiceCard} from '../components/services/ServiceCard';
import {
  ASSISTANT_REPLIES,
  INITIAL_CHAT,
  type ChatMessage,
} from '../data/assistant';
import {
  DEFAULT_SELECTED_SPOT,
  type ParkingDuration,
  type ParkingSpotId,
} from '../data/parking';
import {SERVICES} from '../data/services';
import {useAppNavigation} from '../navigation/NavigationContext';
import {colors, fonts, layout} from '../constants/theme';

export function ServicesScreen() {
  const {openBookingForm, showServiceRequestSent} = useAppNavigation();
  const insets = useSafeAreaInsets();

  const [segment, setSegment] = useState<ServicesSegment>('services');
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpotId>(
    DEFAULT_SELECTED_SPOT,
  );
  const [duration, setDuration] = useState<ParkingDuration>('2h');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_CHAT);

  const handleBook = (serviceId: string) => {
    if (serviceId === 'parking') {
      setSegment('parking');
      return;
    }
    openBookingForm(serviceId);
  };

  const handleReserve = () => {
    showServiceRequestSent();
  };

  const handleQuickPrompt = (prompt: string) => {
    const userMessage: ChatMessage = {
      id: `${Date.now()}-user`,
      role: 'user',
      text: prompt,
    };
    const reply = ASSISTANT_REPLIES[prompt] ?? 'Thanks for your question.';
    const assistantMessage: ChatMessage = {
      id: `${Date.now()}-assistant`,
      role: 'assistant',
      text: reply,
    };
    setMessages(prev => [...prev, userMessage, assistantMessage]);
  };

  return (
    <View style={styles.ServicesScreenFacetChassis}>
      <ScrollView
        contentContainerStyle={[
          styles.ServicesScreenScrollContent,
          {paddingTop: insets.top + 16},
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.ServicesScreenHeader}>
          <Text style={styles.ServicesScreenTitleFiligree}>Services</Text>
          <Text style={styles.ServicesScreenSubtitleFiligree}>
            Request guest services, reserve parking access, or ask for visit
            assistance.
          </Text>
          <SegmentTabs active={segment} onChange={setSegment} />
        </View>

        {segment === 'services' && (
          <View style={styles.ServicesScreenList}>
            {SERVICES.map(service => (
              <ServiceCard
                key={service.id}
                service={service}
                onBook={() => handleBook(service.id)}
              />
            ))}
          </View>
        )}

        {segment === 'parking' && (
          <ParkingPanel
            selectedSpot={selectedSpot}
            duration={duration}
            onSelectSpot={setSelectedSpot}
            onSelectDuration={setDuration}
            onReserve={handleReserve}
          />
        )}

        {segment === 'assistant' && (
          <AssistantPanel
            messages={messages}
            onQuickPrompt={handleQuickPrompt}
          />
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  ServicesScreenFacetChassis: {
    backgroundColor: colors.surface,
    flex: 1,
  },
  ServicesScreenScrollContent: {
    gap: 14,
    paddingBottom: 24,
    paddingHorizontal: 20,
  },

  ServicesScreenHeader: {
    borderBottomColor: colors.cardBorder,
    borderBottomWidth: 1,
    gap: 5,
    marginBottom: 4,
    marginHorizontal: -layout.screenPadding,
    paddingBottom: 4,
    paddingHorizontal: layout.screenPadding,
  },
  ServicesScreenTitleFiligree: {
    color: colors.cream,
    fontFamily: fonts.serifBold,
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.3,
    lineHeight: 28.6,
  },

  ServicesScreenSubtitleFiligree: {
    color: colors.body,
    fontFamily: fonts.sansRegular,
    fontSize: 13,
    lineHeight: 18.2,
  },
  ServicesScreenList: {
    gap: 12,
  },
});
