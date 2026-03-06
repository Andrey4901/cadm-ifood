import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  ScrollView, 
  SafeAreaView, 
  TouchableOpacity,
  StatusBar
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function App() {
  // Dados de exemplo para preencher a tela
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

  const promocoes = [
    { id: '1', title: 'Nosso X-Bacon', desc: 'Com alface fresquinha', price: 'R$ 24,99', oldPrice: 'R$ 29,99', time: '42-52 min' },
    { id: '2', title: 'Everest', desc: 'Sabor puro, sem tomate', price: 'R$ 28,99', oldPrice: 'R$ 34,99', time: '30-40 min' },
    { id: '3', title: 'X-Fraldinha', desc: 'Na mini-baguete', price: 'R$ 32,99', oldPrice: 'R$ 38,99', time: '35-45 min' },
  ];

  const lojas = ['1', '2', '3', '4', '5'];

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

        {/* BANNER PRINCIPAL */}
        <View style={styles.bannerContainer}>
          <View style={styles.bannerPlaceholder}>
            <Text style={styles.bannerText}>Espaço para o Banner Promocional</Text>
          </View>
          <View style={styles.paginationDots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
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
              <View style={styles.promoImagePlaceholder} />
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
            <TouchableOpacity key={item} style={styles.storeLogoContainer}>
              <View style={styles.storeLogoPlaceholder} />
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
    // --- Ajustes para simular tela de celular no navegador ---
    width: '100%',
    maxWidth: 480, // Limita a largura ao tamanho de um celular grande
    alignSelf: 'center', // Centraliza o "celular" na tela do seu PC
    
    // (Opcional) Adiciona uma sombrinha leve para destacar o formato do celular no fundo branco do navegador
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
  bannerContainer: {
    marginVertical: 16,
    alignItems: 'center',
  },
  bannerPlaceholder: {
    width: '92%',
    height: 140,
    backgroundColor: '#3ea175',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  paginationDots: {
    flexDirection: 'row',
    marginTop: 8,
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
  promoImagePlaceholder: {
    width: 70,
    height: 70,
    backgroundColor: '#f4f4f4',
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
  storeLogoPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f4f4f4',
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