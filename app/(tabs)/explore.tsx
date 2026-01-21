import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { Collapsible } from '@/components/ui/collapsible';
import { ExternalLink } from '@/components/external-link';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  fetch('https://pokeapi.co/api/v2/pokemon/', {
  method: 'GET',
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'name',
    url : 'pic',
  }),
});
  return (
    
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#D0D0D0', dark: 'black' }}
      headerImage={
      <Image
               source={require("@/assets/images/pokedex.png")}
               style={styles.pokedexLogo}
             />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{
            fontFamily: Fonts.rounded,
          }}>
          Découvre les tous !
        </ThemedText>
      </ThemedView>
      <ThemedText>Fait défiler les pokemon en cliquant sur suivant ou précédent</ThemedText>

      
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
    pokedexLogo: {
    height: 250,
    width: 380,
    bottom: 0,
    left: 0,
    position: "absolute",
    resizeMode: "contain",
  },
});
