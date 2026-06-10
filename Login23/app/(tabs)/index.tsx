import { ScrollView, StyleSheet, View, Pressable, Dimensions, ImageBackground } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export default function HomeScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const colors = Colors[colorScheme ?? 'light'];

  // Hacer responsive la altura y el tamaño del emoji
  const heroHeight = Math.min(screenHeight * 0.45, 400);
  const pizzaEmojiSize = Math.min(screenWidth * 0.8, 280);

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      {/* Header Hero Section with Pizza Cover */}
      <View style={[styles.heroSection, { 
        backgroundColor: colors.tint,
        height: heroHeight,
      }]}>
        {/* Pizza Background */}
        <ImageBackground
          source={require('@/assets/pizza.png')}
          style={[styles.pizzaCover, { height: heroHeight }]}
          imageStyle={styles.pizzaImage}
        />
        <View style={styles.heroContent}>
          <ThemedText style={[styles.heroTitle, { fontSize: Math.min(screenWidth * 0.11, 42) }]}>Ranniel Pizza</ThemedText>
          <ThemedText style={[styles.heroSubtitle, { fontSize: Math.min(screenWidth * 0.04, 16) }]}>Las Mejores Pizzas de la Región</ThemedText>
          <View style={styles.decorativeLine} />
        </View>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { 
          backgroundColor: isDark ? '#1e4d5f' : '#e8f4f8',
          borderLeftColor: colors.tint,
          borderLeftWidth: 4
        }]}>
          <ThemedText style={styles.statNumber}>25+</ThemedText>
          <ThemedText style={styles.statLabel}>Variedades</ThemedText>
        </View>
        <View style={[styles.statCard, { 
          backgroundColor: isDark ? '#1e4d5f' : '#e8f4f8',
          borderLeftColor: colors.tint,
          borderLeftWidth: 4
        }]}>
          <ThemedText style={styles.statNumber}>30min</ThemedText>
          <ThemedText style={styles.statLabel}>Entrega Rápida</ThemedText>
        </View>
      </View>

      {/* Features Section */}
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle" style={styles.sectionTitle}>✨ Servicios</ThemedText>
        
        <FeatureItem 
          icon="📋" 
          title="Menú Completo"
          description="Explora nuestras deliciosas pizzas, pastas y postres"
          colors={colors}
          isDark={isDark}
        />
        <FeatureItem 
          icon="🛵" 
          title="Delivery Rápido"
          description="Entrega a domicilio en 30 minutos o menos"
          colors={colors}
          isDark={isDark}
        />
        <FeatureItem 
          icon="💳" 
          title="Pago Seguro"
          description="Múltiples métodos de pago disponibles"
          colors={colors}
          isDark={isDark}
        />
        <FeatureItem 
          icon="⭐" 
          title="Ofertas Especiales"
          description="Descuentos y promociones todas las semanas"
          colors={colors}
          isDark={isDark}
        />
      </ThemedView>

      {/* Action Buttons */}
      <ThemedView style={styles.section}>
        <Pressable style={[styles.button, { backgroundColor: colors.tint }]}>
          <ThemedText style={styles.buttonText}>Ver Menú Completo</ThemedText>
        </Pressable>
        <Pressable style={[styles.buttonSecondary, { 
          borderColor: colors.tint,
          borderWidth: 2
        }]}>
          <ThemedText style={[styles.buttonTextSecondary, { color: colors.tint }]}>
            Ver Mis Pedidos
          </ThemedText>
        </Pressable>
      </ThemedView>

      {/* Footer Info */}
      <ThemedView style={[styles.footerSection, { 
        backgroundColor: isDark ? '#1a2a2f' : '#f5f5f5',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20
      }]}>
        <ThemedText style={styles.footerTitle}>🔥 Pide Ahora</ThemedText>
        <ThemedText style={styles.footerText}>
          Disfruta de las mejores pizzas artesanales. Delivery rápido a tu puerta
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

function FeatureItem({ icon, title, description, colors, isDark }: any) {
  return (
    <View style={[styles.featureItem, { 
      backgroundColor: isDark ? '#1e4d5f' : '#f0f8fc',
      borderRadius: 12
    }]}>
      <ThemedText style={styles.featureIcon}>{icon}</ThemedText>
      <View style={styles.featureContent}>
        <ThemedText style={styles.featureTitle}>{title}</ThemedText>
        <ThemedText style={styles.featureDescription}>{description}</ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 40,
  },
  heroSection: {
    backgroundColor: 'transparent',
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'center',
    overflow: 'hidden',
    marginBottom: -30,
    zIndex: 0,
  },
  pizzaCover: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    opacity: 1,
    zIndex: 0,
  },
  pizzaImage: {
    resizeMode: 'cover',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    zIndex: 1,
  },
  pizzaCoverEmoji: {
    aspectRatio: 1,
  },
  heroContent: {
    alignItems: 'center',
    paddingBottom: 30,
    zIndex: 2,
    width: '100%',
    paddingVertical: 20,
  },
  heroTitle: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#ffd700',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#ffe680',
    marginBottom: 20,
    fontWeight: '500',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  decorativeLine: {
    width: 60,
    height: 4,
    backgroundColor: '#fff',
    borderRadius: 2,
    opacity: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: -25,
    gap: 15,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statLabel: {
    fontSize: 13,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionTitle: {
    marginBottom: 20,
    fontSize: 22,
  },
  featureItem: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
    alignItems: 'center',
    gap: 15,
  },
  featureIcon: {
    fontSize: 32,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    opacity: 0.7,
    lineHeight: 18,
  },
  button: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonSecondary: {
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 12,
    alignItems: 'center',
  },
  buttonTextSecondary: {
    fontSize: 16,
    fontWeight: '600',
  },
  footerSection: {
    marginHorizontal: 20,
    padding: 24,
    alignItems: 'center',
    textAlign: 'center',
  },
  footerTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  footerText: {
    fontSize: 14,
    opacity: 0.7,
    lineHeight: 20,
  },
});
