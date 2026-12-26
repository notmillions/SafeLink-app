import React, { useState, useRef } from 'react';
import {
  View, Text, StyleSheet, FlatList, TextInput,
  TouchableOpacity, KeyboardAvoidingView, Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/types';
import { AppScreen, AppHeader, AppCard } from '../components';
import { Colors, Typography, Spacing, Radius, Shadows } from '../theme';
import { mockChatMessages, mockChatSuggestions, mockInlineCard } from '../data';
import type { ChatMessage } from '../types';

type Nav = StackNavigationProp<RootStackParamList, 'AIChat'>;

export const AIChatScreen: React.FC = () => {
  const navigation = useNavigation<Nav>();
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages);
  const [text, setText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = (content: string) => {
    if (!content.trim()) return;
    const userMsg: ChatMessage = {
      id: String(Date.now()),
      role: 'user',
      content: content.trim(),
      timestamp: new Date().toISOString(),
      isRead: true,
    };
    const coachReply: ChatMessage = {
      id: String(Date.now() + 1),
      role: 'coach',
      content: 'Je prends note de votre message. Voici une recommandation basée sur votre profil de santé.',
      timestamp: new Date().toISOString(),
      isRead: false,
    };
    setMessages(prev => [...prev, userMsg, coachReply]);
    setText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => {
    const isCoach = item.role === 'coach';
    return (
      <View style={[styles.msgRow, isCoach ? styles.msgRowCoach : styles.msgRowUser]}>
        {isCoach && (
          <View style={styles.coachAvatar}>
            <Ionicons name="sparkles" size={14} color={Colors.aiLavender as string} />
          </View>
        )}
        <View style={[styles.bubble, isCoach ? styles.bubbleCoach : styles.bubbleUser]}>
          {isCoach && (
            <Text style={[Typography.caption, { color: Colors.aiLavender as string, marginBottom: 2 }]}>
              Coach IA
            </Text>
          )}
          <Text style={[
            Typography.body,
            { color: isCoach ? Colors.textPrimary : Colors.white },
          ]}>
            {item.content}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <AppScreen style={{ backgroundColor: Colors.background }}>
      <AppHeader
        title="Coach IA"
        showBack
        onBack={() => navigation.goBack()}
        rightElement={
          <View style={styles.onlineDot}>
            <View style={styles.dot} />
            <Text style={[Typography.caption, { color: Colors.success }]}>En ligne</Text>
          </View>
        }
      />

      {/* Inline recommendation card */}
      <AppCard variant="soft" style={styles.inlineCard}>
        <View style={styles.inlineRow}>
          <View style={[styles.inlineIcon, { backgroundColor: mockInlineCard.accentColor + '22' }]}>
            <Ionicons name={mockInlineCard.iconName as any} size={18} color={mockInlineCard.accentColor} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={Typography.h4}>{mockInlineCard.title}</Text>
            <Text style={[Typography.caption, { color: Colors.textMuted }]}>{mockInlineCard.description}</Text>
          </View>
          <TouchableOpacity style={styles.inlineAction}>
            <Text style={[Typography.caption, { color: Colors.primary, fontWeight: '700' }]}>
              {mockInlineCard.actionLabel}
            </Text>
          </TouchableOpacity>
        </View>
      </AppCard>

      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={item => item.id}
        renderItem={renderMessage}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        onLayout={() => flatListRef.current?.scrollToEnd()}
      />

      {/* Suggestions */}
      <View style={styles.suggestionsWrap}>
        <FlatList
          data={mockChatSuggestions}
          keyExtractor={(_, i) => String(i)}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: Spacing.xs, paddingHorizontal: Spacing.base }}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.suggestionChip} onPress={() => sendMessage(item)}>
              <Text style={[Typography.caption, { color: Colors.primary, fontWeight: '600' }]}>{item}</Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {/* Input bar */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <View style={styles.inputBar}>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Écrivez votre message…"
            placeholderTextColor={Colors.textMuted}
            style={styles.textInput}
            multiline
            maxLength={500}
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(text)}
          />
          <TouchableOpacity
            style={[styles.sendBtn, text.trim() ? styles.sendBtnActive : {}]}
            onPress={() => sendMessage(text)}
            disabled={!text.trim()}
          >
            <Ionicons name="send" size={18} color={text.trim() ? Colors.white : Colors.textMuted} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </AppScreen>
  );
};

const styles = StyleSheet.create({
  inlineCard: { marginHorizontal: Spacing.base, marginBottom: Spacing.xs },
  inlineRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  inlineIcon: {
    width: 36, height: 36, borderRadius: Radius.md, alignItems: 'center', justifyContent: 'center',
  },
  inlineAction: {
    backgroundColor: '#EFF6FF', paddingHorizontal: Spacing.sm,
    paddingVertical: 4, borderRadius: Radius.full,
  },
  messagesList: {
    padding: Spacing.base, gap: Spacing.sm, paddingBottom: Spacing.lg,
  },
  msgRow: { flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.xs },
  msgRowCoach: { justifyContent: 'flex-start' },
  msgRowUser: { justifyContent: 'flex-end' },
  coachAvatar: {
    width: 30, height: 30, borderRadius: Radius.full,
    backgroundColor: '#1E1B4B', alignItems: 'center', justifyContent: 'center',
  },
  bubble: {
    maxWidth: '78%', borderRadius: Radius.lg,
    padding: Spacing.sm, paddingHorizontal: Spacing.md,
  },
  bubbleCoach: {
    backgroundColor: Colors.surface, borderBottomLeftRadius: 4,
    ...Shadows.sm,
  },
  bubbleUser: {
    backgroundColor: Colors.primary, borderBottomRightRadius: 4,
  },
  suggestionsWrap: { paddingVertical: Spacing.xs },
  suggestionChip: {
    backgroundColor: '#EFF6FF', paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs, borderRadius: Radius.full,
  },
  inputBar: {
    flexDirection: 'row', alignItems: 'flex-end', gap: Spacing.sm,
    padding: Spacing.sm, backgroundColor: Colors.surface,
    borderTopWidth: 1, borderTopColor: Colors.divider,
  },
  textInput: {
    flex: 1, minHeight: 40, maxHeight: 100,
    backgroundColor: Colors.surfaceSoft, borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md, paddingVertical: Spacing.sm,
    color: Colors.textPrimary, fontSize: 15,
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: Radius.full,
    backgroundColor: Colors.border, alignItems: 'center', justifyContent: 'center',
  },
  sendBtnActive: { backgroundColor: Colors.primary },
  onlineDot: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.success },
});
