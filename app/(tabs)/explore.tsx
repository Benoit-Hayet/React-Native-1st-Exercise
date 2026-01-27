// Import des hooks React pour gérer le cycle de vie et l’état du composant
import { useEffect, useState } from "react";

// Import des composants natifs React Native
import { StyleSheet, Button, View } from "react-native";

// Composant Image optimisé fourni par Expo
import { Image } from "expo-image";

// Composant custom pour l’effet de scroll avec image en header
import ParallaxScrollView from "@/components/parallax-scroll-view";

// Composants custom pour le texte et les vues thémées (dark/light)
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

// Constantes de thème (polices, couleurs, etc.)
import { Fonts } from "@/constants/theme";

// Déclaration du composant principal de l’écran
export default function TabTwoScreen() {

  // État qui stocke l’ID du Pokémon affiché (commence à 1)
  const [pokemonId, setPokemonId] = useState(1);

  // État qui stocke TOUTES les infos du Pokémon récupérées depuis l’API
  const [pokemonInfos, setPokemonInfos] = useState<any>(null);

  // État pour savoir si l’API est en cours de chargement
  const [loading, setLoading] = useState(false);

  // Fonction qui récupère les infos d’un Pokémon via l’API
  const getPokemon = async () => {
    try {
      // On indique que le chargement commence
      setLoading(true);

      // Appel HTTP GET vers la PokeAPI avec l’ID actuel
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemonId}`
      );

      // Conversion de la réponse en JSON
      const data = await response.json();

      // On stocke les données reçues dans l’état
      setPokemonInfos(data);

    } catch (error) {
      // En cas d’erreur réseau ou API
      console.error("Erreur lors du fetch Pokémon :", error);
    } finally {
      // Quoi qu’il arrive, on arrête le chargement
      setLoading(false);
    }
  };

  // Hook qui s’exécute quand le composant est monté
  // OU quand pokemonId change
  useEffect(() => {
    getPokemon();
  }, [pokemonId]);

  // Fonction appelée quand on appuie sur "Précédent"
  const leftPress = () => {
    // Sécurité pour ne pas descendre en dessous de l’ID 1
    if (pokemonId > 1) {
      setPokemonId(pokemonId - 1);
    }
  };

  // Fonction appelée quand on appuie sur "Suivant"
  const rightPress = () => {
    setPokemonId(pokemonId + 1);
  };

  // Rendu JSX du composant
  return (
    <ParallaxScrollView
      // Couleurs du header selon le thème
      headerBackgroundColor={{ light: "#D0D0D0", dark: "black" }}

      // Image affichée en haut avec effet parallax
      headerImage={
        <Image
          source={require("@/assets/images/pokedex.png")}
          style={styles.pokedexLogo}
        />
      }
    >
      {/* Conteneur du titre */}
      <ThemedView style={styles.titleContainer}>
        <ThemedText
          type="title"
          style={{ fontFamily: Fonts.rounded }}
        >
          Découvre les tous !
        </ThemedText>
      </ThemedView>

      {/* Texte descriptif */}
      <ThemedText>
        Fais défiler les Pokémon avec les boutons
      </ThemedText>

      {/* Affichage du chargement */}
      {loading && <ThemedText>Chargement...</ThemedText>}

      {/* Affichage du Pokémon UNIQUEMENT quand les données sont là */}
      {pokemonInfos && !loading && (
        <View style={styles.pokemonContainer}>
          
          {/* Nom du Pokémon */}
          <ThemedText style={styles.pokemonName}>
            {pokemonInfos.name}
          </ThemedText>

          {/* Image du Pokémon */}
          <Image
            source={{ uri: pokemonInfos.sprites.front_default }}
            style={styles.pokemonImage}
          />
        </View>
      )}

      {/* Boutons de navigation */}
      <View style={styles.fixToText}>
        <Button title="Précédent" onPress={leftPress} />
        <Button title="Suivant" onPress={rightPress} />
      </View>
    </ParallaxScrollView>
  );
}

// Styles du composant
const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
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
  pokemonContainer: {
    alignItems: "center",
    marginVertical: 20,
  },
  pokemonName: {
    fontSize: 24,
    marginBottom: 10,
    textTransform: "capitalize",
  },
  pokemonImage: {
    width: 150,
    height: 150,
  },
  fixToText: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },
});
