import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView, 
  TouchableOpacity,
  StatusBar,
  Image,
  Dimensions
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function App() {
  const categorias = [
    { id: '1', title: 'Restaurantes', icon: 'utensils' },
    { id: '2', title: 'Mercados', icon: 'shopping-basket' },
    { id: '3', title: 'Clube iFood', icon: 'gem' },
    { id: '4', title: 'Farmácias', icon: 'briefcase-medical' },
    { id: '5', title: 'Pet shops', icon: 'paw' },
    { id: '6', title: 'Express', icon: 'bolt' },
    { id: '7', title: 'Bebidas', icon: 'wine-bottle' },
    { id: '8', title: 'Shopping', icon: 'shopping-bag' },
  ];

   const promoImageUrls = [
    'https://i.imgur.com/KiV5mYX.png', // Foto de hambúrguer com bacon e alface
    'https://i.imgur.com/JoOineX.jpeg', // Foto de hambúrguer alto
    'https://i.imgur.com/pv1E2t7.jpeg'  // Foto de sanduíche de fraldinha
  ];

  const storeIconUrls = [
    'https://img.freepik.com/vetores-premium/projeto-de-logo-da-pizza_9845-319.jpg?semt=ais_hybrid&w=740&q=80', // Ícone de Pizza
    'https://img.freepik.com/vetores-gratis/burger-cartoon-vector-icon-ilustracao-icon-de-objeto-de-comida-vector-plano-isolado_138676-13218.jpg?semt=ais_hybrid&w=740&q=80', // Ícone de Hambúrguer
    'https://img.freepik.com/vetores-premium/sushi-logo-design_1051-2390.jpg', // Ícone de Sushi
    'https://img.freepik.com/free-vector/vintage-coffee-house-vector-logo-design_47987-24738.jpg?semt=ais_rp_progressive&w=740&q=80', // Ícone de Café
    'https://cdn.create.vista.com/downloads/f175446b-7e58-4b4d-9a3b-865ece244e60_1024.jpeg'  // Ícone de Macarrão
  ];

  // NOVA LISTA DE BANNERS
  const banners = [
    { id: '1', title: 'TUDO 40% OFF HOJE!', sub: 'Aproveite as ofertas exclusivas', color: '#3ea175', emoji:'💰' },
    { id: '2', title: 'ENTREGA GRÁTIS', sub: 'No seu lanche favorito', color: '#ea1d2c', emoji: '🛒' },
    { id: '3', title: 'CUPONS DE R$15',  sub: 'Resgate agora mesmo', color: '#ff7b00', emoji: '🏷️' },
  ];

  const promocoes = [
    { id: '1', title: 'Nosso X-Bacon', desc: 'Com alface fresquinha', price: 'R$ 24,99', oldPrice: 'R$ 29,99', time: '42-52 min', imageUrl: promoImageUrls[0] },
    { id: '2', title: 'Everest', desc: 'Sabor puro, sem tomate', price: 'R$ 28,99', oldPrice: 'R$ 34,99', time: '30-40 min', imageUrl: promoImageUrls[1] },
    { id: '3', title: 'X-Fraldinha', desc: 'Na mini-baguete', price: 'R$ 32,99', oldPrice: 'R$ 38,99', time: '35-45 min', imageUrl: promoImageUrls[2] },
  ];

  const lojas = [
    { id: '1', iconUrl: storeIconUrls[0] },
    { id: '2', iconUrl: storeIconUrls[1] },
    { id: '3', iconUrl: storeIconUrls[2] },
    { id: '4', iconUrl: storeIconUrls[3] },
    { id: '5', iconUrl: storeIconUrls[4] },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.locationContainer}>
          <Text style={styles.locationText}>R. Exemplo de Endereço, 123</Text>
          <MaterialIcons name="keyboard-arrow-down" size={20} color="#ea1d2c" />
        </View>
        <TouchableOpacity style={styles.bellIcon}>
          <Ionicons name="notifications-outline" size={24} color="#ea1d2c" />
          <View style={styles.badge}>
            <Text style={styles.badgeText}>1</Text>
          </View>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* CATEGORIAS */}
        <View style={styles.categoriesContainer}>
          {categorias.map((item) => (
            <TouchableOpacity key={item.id} style={styles.categoryBox}>
              <View style={styles.categoryIconPlaceholder}>
                <FontAwesome5 name={item.icon} size={20} color="#ea1d2c" />
              </View>
              <Text style={styles.categoryText}>{item.title}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* CARROSSEL DE BANNERS (NOVO) */}
        <View style={styles.bannerSection}>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false} 
            style={styles.bannerScroll}
            contentContainerStyle={styles.bannerScrollContent}
          >
            {banners.map((item) => (
              <View key={item.id} style={[styles.bannerContent, { backgroundColor: item.color }]}>
                {/* Ícones de fundo (Decoração) */}
                <FontAwesome5 name="percent" size={16} color="rgba(255,255,255,0.3)" style={[styles.bannerDecoIcon, { top: 10, left: 10, transform: [{ rotate: '-15deg' }] }]} />
                <Ionicons name="star" size={16} color="rgba(255,255,255,0.4)" style={[styles.bannerDecoIcon, { bottom: 15, right: 30 }]} />
                
                {/* Textos do lado esquerdo */}
                <View style={styles.bannerTextContainer}>
                  <Text style={styles.bannerTitleText}>{item.title}</Text>
                  <Text style={styles.bannerSubTitleText}>{item.sub}</Text>
                </View>

                {/* Emoji gigante do lado direito */}
                <Text style={styles.bannerEmoji}>{item.emoji}</Text>
              </View>
            ))}
          </ScrollView>
          <View style={styles.paginationDots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* PROMOÇÕES COM ENTREGA GRÁTIS */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Promoções com entrega grátis</Text>
          <Text style={styles.seeMore}>Ver mais</Text>
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalList}>
          {promocoes.map((item) => (
            <TouchableOpacity key={item.id} style={styles.promoCard}>
              <Image source={{ uri: item.imageUrl }} style={styles.promoImage} resizeMode="cover" />
              <View style={styles.promoInfo}>
                <Text style={styles.promoTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.promoDesc} numberOfLines={1}>{item.desc}</Text>
                <View style={styles.priceRow}>
                  <Text style={styles.promoPrice}>{item.price}</Text>
                  <Text style={styles.promoOldPrice}>{item.oldPrice}</Text>
                </View>
                <Text style={styles.promoDelivery}>{item.time} • <Text style={styles.freeDelivery}>Grátis</Text></Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* CUPOM E ENTREGA GRÁTIS */}
        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Cupom e entrega grátis</Text>
            <Text style={styles.sectionSubtitle}>Use seu cupom aqui!</Text>
          </View>
          <Text style={styles.seeMore}>Ver mais</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={[styles.horizontalList, { marginBottom: 20 }]}>
          {lojas.map((item) => (
            <TouchableOpacity key={item.id} style={styles.storeLogoContainer}>
              <Image source={{ uri: item.iconUrl }} style={styles.storeLogo} resizeMode="cover" />
            </TouchableOpacity>
          ))}
        </ScrollView>

      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#333" />
          <Text style={styles.navTextActive}>Início</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="search" size={24} color="#999" />
          <Text style={styles.navText}>Busca</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="storefront" size={24} color="#999" />
          <Text style={styles.navText}>Loja iFood</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="receipt-outline" size={24} color="#999" />
          <Text style={styles.navText}>Pedidos</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="person-outline" size={24} color="#999" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5, 
  },
  scrollContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  bellIcon: {
    position: 'absolute',
    right: 16,
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    backgroundColor: '#ea1d2c',
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    justifyContent: 'space-between',
  },
  categoryBox: {
    width: '23%',
    alignItems: 'center',
    marginBottom: 16,
  },
  categoryIconPlaceholder: {
    width: 60,
    height: 60,
    backgroundColor: '#f4f4f4',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#333',
    textAlign: 'center',
  },
  bannerSection: {
    marginVertical: 16,
     alignItems: 'center',
  },
  
  // Opcional, mas garante que o Scroll ocupe 100% da largura disponível
  bannerScroll: {
    width: '100%',
  },

  // ... (mantenha os outros estilos iguais)

  paginationDots: {
    flexDirection: 'row',
    marginTop: 12,
    justifyContent: 'center', // <-- ADICIONE ESTA LINHA para manter os pontos centralizados
  },
  bannerScrollContent: {
    paddingLeft: 16,
    paddingRight: 8,
  },
  bannerContent: {
    width: 310, 
    height: 140,
    borderRadius: 12,
    flexDirection: 'row', // <-- Coloca os itens lado a lado
    justifyContent: 'space-between', // <-- Empurra o texto para a esquerda e o emoji para a direita
    alignItems: 'center',
    padding: 16,
    marginRight: 12, 
    position: 'relative',
    overflow: 'hidden',
  },
  bannerTextContainer: {
    flex: 1, // Faz a caixa de texto ocupar o espaço disponível sem empurrar o emoji pra fora
    paddingRight: 10,
  },
  bannerTitleText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    textAlign: 'left', // <-- Agora o texto fica alinhado à esquerda
  },
  bannerSubTitleText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'left', // <-- Agora o texto fica alinhado à esquerda
    marginTop: 4,
    opacity: 0.9,
  },
  bannerEmoji: {
    fontSize: 56, // <-- Tamanho do emoji gigante
  },
  bannerDecoIcon: {
    position: 'absolute',
  },
  paginationDots: {
    flexDirection: 'row',
    marginTop: 12,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#ccc',
    marginHorizontal: 3,
  },
  dotActive: {
    backgroundColor: '#666',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    marginTop: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 2,
  },
  seeMore: {
    fontSize: 14,
    color: '#ea1d2c',
    fontWeight: 'bold',
  },
  horizontalList: {
    paddingLeft: 16,
  },
  promoCard: {
    width: 300,
    flexDirection: 'row',
    marginRight: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: '#eee',
  },
  promoImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
  },
  promoInfo: {
    marginLeft: 12,
    flex: 1,
    justifyContent: 'center',
  },
  promoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  promoDesc: {
    fontSize: 12,
    color: '#999',
    marginVertical: 2,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#3ea175',
    marginRight: 6,
  },
  promoOldPrice: {
    fontSize: 12,
    color: '#999',
    textDecorationLine: 'line-through',
  },
  promoDelivery: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  freeDelivery: {
    color: '#3ea175',
    fontWeight: 'bold',
  },
  storeLogoContainer: {
    marginRight: 16,
  },
  storeLogo: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: '#eee',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#fff',
  },
  navItem: {
    alignItems: 'center',
  },
  navText: {
    fontSize: 10,
    color: '#999',
    marginTop: 4,
  },
  navTextActive: {
    fontSize: 10,
    color: '#333',
    fontWeight: 'bold',
    marginTop: 4,
  }
});