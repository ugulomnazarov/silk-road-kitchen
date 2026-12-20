import { router } from 'expo-router';
import React from 'react';
import { ImageBackground, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card, Eyebrow, OutlineButton, PrimaryButton } from '../../components/ui';
import { colors } from '../../constants/theme';

const hero = 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&auto=format&fit=crop&q=90';
export default function HomeScreen() {
  return <SafeAreaView style={styles.safe} edges={['top']}><ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
    <View style={styles.topline}><Text style={styles.wordmark}>SRK<Text style={styles.dot}>.</Text></Text><View style={styles.open}><View style={styles.openDot} /><Text style={styles.openText}>OPEN TODAY</Text></View></View>
    <ImageBackground source={{ uri: hero }} imageStyle={styles.heroImage} style={styles.hero}>
      <View style={styles.heroShade} /><View style={styles.heroContent}><Eyebrow>THE TASTE OF UZBEKISTAN</Eyebrow><Text style={styles.heroTitle}>Gather around{ '\n' }something good.</Text><Text style={styles.heroSub}>A little tradition, a lot of heart.</Text></View>
    </ImageBackground>
    <View style={styles.actions}><PrimaryButton title="Book a table" onPress={() => router.push('/book')} /><OutlineButton title="Explore the menu" onPress={() => router.push('/menu')} /></View>
    <Card style={styles.hours}><View><Text style={styles.cardLabel}>COME IN, WE'RE HERE</Text><Text style={styles.hoursText}>Every day, 11:00 – 23:00</Text><Text style={styles.address}>Tashkent · Silk Road Kitchen</Text></View><View style={styles.tea}><Text style={styles.teaText}>☼</Text></View></Card>
    <View style={styles.story}><Eyebrow>MADE TO BE SHARED</Eyebrow><Text style={styles.storyTitle}>Good food. Long evenings. Your people.</Text><Pressable onPress={() => router.push('/menu')}><Text style={styles.link}>A seat at our table <Text style={styles.arrow}>↗</Text></Text></Pressable></View>
  </ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: colors.paper }, content: { paddingHorizontal: 22, paddingBottom: 28 }, topline: { height: 60, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, wordmark: { color: colors.green, fontSize: 23, fontWeight: '900', letterSpacing: -1 }, dot: { color: colors.gold }, open: { flexDirection: 'row', alignItems: 'center', gap: 7 }, openDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#78966B' }, openText: { color: colors.muted, fontSize: 10, letterSpacing: 1, fontWeight: '800' }, hero: { height: 390, borderRadius: 28, overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: '#66715A' }, heroImage: { borderRadius: 28 }, heroShade: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(24,34,24,0.39)' }, heroContent: { padding: 24, paddingBottom: 28 }, heroTitle: { color: 'white', fontSize: 36, lineHeight: 41, letterSpacing: -1, fontWeight: '800' }, heroSub: { color: '#F0EBDD', fontSize: 15, marginTop: 10 }, actions: { gap: 10, marginTop: 17 }, hours: { marginTop: 20, padding: 19, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }, cardLabel: { fontSize: 10, letterSpacing: 1.5, color: colors.gold, fontWeight: '800' }, hoursText: { color: colors.ink, fontWeight: '800', fontSize: 15, marginTop: 6 }, address: { color: colors.muted, fontSize: 13, marginTop: 3 }, tea: { width: 46, height: 46, borderRadius: 16, backgroundColor: colors.greenSoft, alignItems: 'center', justifyContent: 'center' }, teaText: { color: colors.green, fontSize: 24 }, story: { marginTop: 30, paddingHorizontal: 3 }, storyTitle: { color: colors.ink, fontSize: 22, fontWeight: '800', lineHeight: 28, maxWidth: 280 }, link: { color: colors.green, fontWeight: '800', fontSize: 14, marginTop: 14 }, arrow: { color: colors.gold } });
