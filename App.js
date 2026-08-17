import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
  StatusBar,
  Linking,
} from 'react-native';

const CARS_DATA = [
  {
    id: '1',
    name: 'Toyota Corolla',
    category: 'Sedán',
    pricePerDay: 45,
    rating: 4.8,
    transmission: 'Automático',
    passengers: 5,
    fuel: 'Gasolina',
    fuelLevel: '100% (Tanque Lleno)',
    image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&q=80',
    features: ['Aire Acondicionado', 'Bluetooth', 'GPS Nativo', 'Cámara Trasera'],
  },
  {
    id: '2',
    name: 'Suzuki Jimny 4x4',
    category: '4x4',
    pricePerDay: 55,
    rating: 4.9,
    transmission: 'Manual',
    passengers: 4,
    fuel: 'Gasolina',
    fuelLevel: '85% (3/4 Tanque)',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80',
    features: ['Tracción 4x4', 'Traspaso de Terreno', 'Bluetooth', 'A/C de Alto Flujo'],
  },
  {
    id: '3',
    name: 'Ford Explorer XL',
    category: 'SUV',
    pricePerDay: 85,
    rating: 4.7,
    transmission: 'Automático',
    passengers: 7,
    fuel: 'Híbrido',
    fuelLevel: '100% (Tanque Lleno)',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
    features: ['Asientos de Cuero', 'Pantalla Táctil', 'Cámara 360°', 'Modo Eco/Sport'],
  },
  {
    id: '4',
    name: 'Chevrolet Onix',
    category: 'Económico',
    pricePerDay: 35,
    rating: 4.6,
    transmission: 'Automático',
    passengers: 5,
    fuel: 'Gasolina',
    fuelLevel: '50% (Medio Tanque)',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&q=80',
    features: ['Consumo Eficiente', 'Apple CarPlay', 'Aire Acondicionado'],
  },
];

const CATEGORIES = ['Todos', 'Sedán', 'SUV', '4x4', 'Económico'];

export default function App() {
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'profile'
  const [selectedCar, setSelectedCar] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [rentalDays, setRentalDays] = useState(1);
  const [isBookingModalVisible, setIsBookingModalVisible] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');

  // Filtrado de autos
  const filteredCars = CARS_DATA.filter((car) => {
    const matchesCategory =
      selectedCategory === 'Todos' || car.category === selectedCategory;
    const matchesSearch =
      car.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      car.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const calculateTotal = () => {
    if (!selectedCar) return 0;
    return selectedCar.pricePerDay * rentalDays + 12 * rentalDays;
  };

  const handleOpenWhatsApp = () => {
    const phoneNumber = '584240000000'; // Ajusta con tu número si lo deseas
    const message = selectedCar
      ? `¡Hola BARI-CAR! Deseo consultar sobre la disponibilidad del ${selectedCar.name}.`
      : '¡Hola BARI-CAR! Necesito información sobre el servicio de renta de vehículos en Barinas.';
    Linking.openURL(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F4BE1D" />

      {/* --- VISTA DE NAVEGACIÓN PRINCIPAL --- */}
      {activeTab === 'home' ? (
        !selectedCar ? (
          // --- HOME / CATÁLOGO ---
          <View style={{ flex: 1 }}>
            <View style={styles.header}>
              <View style={styles.headerTop}>
                <View>
                  <Text style={styles.logoText}>BARI-CAR</Text>
                  <Text style={styles.tagline}>Renta de Vehículos • La Marquesa de los Llanos</Text>
                </View>
                <View style={styles.cityBadge}>
                  <Text style={styles.cityBadgeText}>🌴 Barinas</Text>
                </View>
              </View>

              <View style={styles.searchContainer}>
                <Text style={styles.searchIcon}>🔍</Text>
                <TextInput
                  style={styles.searchInput}
                  placeholder="Buscar modelo o tipo de auto..."
                  placeholderTextColor="#7D6608"
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                />
              </View>
            </View>

            <View style={styles.categorySection}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryScroll}>
                {CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[styles.categoryChip, selectedCategory === category && styles.categoryChipActive]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text style={[styles.categoryChipText, selectedCategory === category && styles.categoryChipTextActive]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <FlatList
              data={filteredCars}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.listContainer}
              showsVerticalScrollIndicator={false}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.carCard} activeOpacity={0.9} onPress={() => setSelectedCar(item)}>
                  <View style={styles.cardImageContainer}>
                    <Image source={{ uri: item.image }} style={styles.carImage} />
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>{item.category}</Text>
                    </View>
                  </View>

                  <View style={styles.cardContent}>
                    <View style={styles.cardHeader}>
                      <Text style={styles.carTitle}>{item.name}</Text>
                      <View style={styles.ratingBadge}>
                        <Text style={styles.ratingText}>⭐ {item.rating}</Text>
                      </View>
                    </View>

                    <View style={styles.specsRow}>
                      <View style={styles.specBadge}><Text style={styles.specText}>👤 {item.passengers}</Text></View>
                      <View style={styles.specBadge}><Text style={styles.specText}>⚙️ {item.transmission}</Text></View>
                      <View style={[styles.specBadge, styles.fuelBadge]}><Text style={styles.fuelText}>⛽ {item.fuelLevel}</Text></View>
                    </View>

                    <View style={styles.cardFooter}>
                      <View>
                        <Text style={styles.priceLabel}>Tarifa por día</Text>
                        <Text style={styles.priceValue}>${item.pricePerDay}<Text style={styles.priceUnit}> /día</Text></Text>
                      </View>
                      <TouchableOpacity style={styles.detailsBtn} onPress={() => setSelectedCar(item)}>
                        <Text style={styles.detailsBtnText}>Ver Detalle →</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        ) : (
          // --- DETALLE DEL VEHÍCULO ---
          <View style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
              <View style={styles.detailHeader}>
                <Image source={{ uri: selectedCar.image }} style={styles.detailImage} />
                <TouchableOpacity style={styles.backBtn} onPress={() => setSelectedCar(null)}>
                  <Text style={styles.backBtnText}>← Volver</Text>
                </TouchableOpacity>
                <View style={styles.detailCategoryBadge}>
                  <Text style={styles.categoryBadgeText}>{selectedCar.category}</Text>
                </View>
              </View>

              <View style={styles.detailBody}>
                <View style={styles.detailTitleRow}>
                  <View>
                    <Text style={styles.detailTitle}>{selectedCar.name}</Text>
                    <Text style={styles.detailSubtitle}>Disponible para entrega inmediata en Barinas</Text>
                  </View>
                  <View style={styles.ratingBadgeLarge}>
                    <Text style={styles.ratingTextLarge}>⭐ {selectedCar.rating}</Text>
                  </View>
                </View>

                <Text style={styles.sectionHeader}>Estado y Especificaciones</Text>
                <View style={styles.specsGrid}>
                  <View style={styles.gridItem}>
                    <Text style={styles.gridIcon}>👤</Text>
                    <Text style={styles.gridLabel}>Capacidad</Text>
                    <Text style={styles.gridValue}>{selectedCar.passengers} Pasajeros</Text>
                  </View>
                  <View style={styles.gridItem}>
                    <Text style={styles.gridIcon}>⚙️</Text>
                    <Text style={styles.gridLabel}>Transmisión</Text>
                    <Text style={styles.gridValue}>{selectedCar.transmission}</Text>
                  </View>
                  <View style={[styles.gridItem, styles.highlightGridItem]}>
                    <Text style={styles.gridIcon}>⛽</Text>
                    <Text style={styles.gridLabel}>Tanque / Combustible</Text>
                    <Text style={styles.gridValueHighlight}>{selectedCar.fuelLevel}</Text>
                  </View>
                  <View style={styles.gridItem}>
                    <Text style={styles.gridIcon}>🛡️</Text>
                    <Text style={styles.gridLabel}>Seguro</Text>
                    <Text style={styles.gridValue}>Cobertura Total</Text>
                  </View>
                </View>

                <Text style={styles.sectionHeader}>Equipamiento Incluido</Text>
                <View style={styles.featuresContainer}>
                  {selectedCar.features.map((feat, idx) => (
                    <View key={idx} style={styles.featureItem}>
                      <Text style={styles.featureCheck}>✓</Text>
                      <Text style={styles.featureText}>{feat}</Text>
                    </View>
                  ))}
                </View>
              </View>
            </ScrollView>

            <View style={styles.bottomBar}>
              <View>
                <Text style={styles.bottomPriceLabel}>Precio Diario</Text>
                <Text style={styles.bottomPriceValue}>${selectedCar.pricePerDay}</Text>
              </View>
              <TouchableOpacity style={styles.reserveBtn} onPress={() => setIsBookingModalVisible(true)}>
                <Text style={styles.reserveBtnText}>Reservar Ahora</Text>
              </TouchableOpacity>
            </View>
          </View>
        )
      ) : (
        // --- PANTALLA DE PERFIL ---
        <ScrollView style={styles.profileContainer} showsVerticalScrollIndicator={false}>
          <View style={styles.profileHeader}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>JF</Text>
            </View>
            <Text style={styles.profileName}>Jesús Flores</Text>
            <Text style={styles.profileEmail}>cliente@baricar.com</Text>
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓ Licencia de Conducir Verificada</Text>
            </View>
          </View>

          <View style={styles.profileMenuSection}>
            <Text style={styles.menuSectionTitle}>Mi Actividad</Text>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>🚗 Mis Reservas Activas</Text>
              <Text style={styles.menuArrow}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>📜 Historial de Alquileres</Text>
              <Text style={styles.menuArrow}>→</Text>
            </TouchableOpacity>

            <Text style={styles.menuSectionTitle}>Preferencias y Pago</Text>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>💳 Métodos de Pago Guardados</Text>
              <Text style={styles.menuArrow}>→</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.menuItem}>
              <Text style={styles.menuItemText}>📍 Ubicación Preferida (Barinas)</Text>
              <Text style={styles.menuArrow}>→</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}

      {/* --- BOTÓN FLOTANTE DE WHATSAPP --- */}
      <TouchableOpacity style={styles.whatsappFloat} activeOpacity={0.85} onPress={handleOpenWhatsApp}>
        <Text style={styles.whatsappIcon}>📱</Text>
      </TouchableOpacity>

      {/* --- NAVEGACIÓN INFERIOR (TAB BAR) --- */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => {
            setActiveTab('home');
            setSelectedCar(null);
          }}
        >
          <Text style={[styles.tabIcon, activeTab === 'home' && styles.tabIconActive]}>🚘</Text>
          <Text style={[styles.tabLabel, activeTab === 'home' && styles.tabLabelActive]}>Catálogo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.tabItem} onPress={() => setActiveTab('profile')}>
          <Text style={[styles.tabIcon, activeTab === 'profile' && styles.tabIconActive]}>👤</Text>
          <Text style={[styles.tabLabel, activeTab === 'profile' && styles.tabLabelActive]}>Mi Perfil</Text>
        </TouchableOpacity>
      </View>

      {/* --- MODAL DE RESERVA --- */}
      <Modal visible={isBookingModalVisible} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Confirmar Reserva</Text>
              <TouchableOpacity onPress={() => setIsBookingModalVisible(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedCar && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.carSelectedName}>{selectedCar.name}</Text>
                <Text style={styles.pickupLocation}>📍 Entrega: Aeropuerto de Barinas / C.C. Cima / Zona Industrial</Text>

                <View style={styles.fuelNoticeBox}>
                  <Text style={styles.fuelNoticeTitle}>⛽ Nivel de combustible:</Text>
                  <Text style={styles.fuelNoticeText}>{selectedCar.fuelLevel}. Retorno con mismo nivel.</Text>
                </View>

                <Text style={styles.labelGroup}>Días de alquiler</Text>
                <View style={styles.daysCounter}>
                  <TouchableOpacity style={styles.counterBtn} onPress={() => setRentalDays(Math.max(1, rentalDays - 1))}>
                    <Text style={styles.counterBtnText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.daysText}>{rentalDays} {rentalDays === 1 ? 'día' : 'días'}</Text>
                  <TouchableOpacity style={styles.counterBtn} onPress={() => setRentalDays(rentalDays + 1)}>
                    <Text style={styles.counterBtnText}>+</Text>
                  </TouchableOpacity>
                </View>

                <Text style={styles.labelGroup}>Método de pago simulado</Text>
                <View style={styles.paymentOptions}>
                  <TouchableOpacity
                    style={[styles.payOpt, paymentMethod === 'card' && styles.payOptActive]}
                    onPress={() => setPaymentMethod('card')}
                  >
                    <Text style={styles.payOptText}>💳 Tarjeta de Crédito/Débito</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.payOpt, paymentMethod === 'pago_móvil' && styles.payOptActive]}
                    onPress={() => setPaymentMethod('pago_móvil')}
                  >
                    <Text style={styles.payOptText}>📲 Pago Móvil / Transferencia</Text>
                  </TouchableOpacity>
                </View>

                <View style={styles.costBreakdown}>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Alquiler ({rentalDays}d x ${selectedCar.pricePerDay})</Text>
                    <Text style={styles.costValue}>${selectedCar.pricePerDay * rentalDays}</Text>
                  </View>
                  <View style={styles.costRow}>
                    <Text style={styles.costLabel}>Seguro Urbano Barinas ($12/día)</Text>
                    <Text style={styles.costValue}>${12 * rentalDays}</Text>
                  </View>
                  <View style={[styles.costRow, styles.totalRow]}>
                    <Text style={styles.totalLabel}>Total a pagar</Text>
                    <Text style={styles.totalValue}>${calculateTotal()}</Text>
                  </View>
                </View>

                <TouchableOpacity
                  style={styles.confirmPayBtn}
                  onPress={() => {
                    setIsBookingModalVisible(false);
                    setIsSuccessModalVisible(true);
                  }}
                >
                  <Text style={styles.confirmPayBtnText}>Pagar y Finalizar Reserva</Text>
                </TouchableOpacity>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* --- MODAL DE ÉXITO --- */}
      <Modal visible={isSuccessModalVisible} animationType="fade" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { alignItems: 'center', paddingVertical: 30 }]}>
            <View style={styles.successBadge}><Text style={{ fontSize: 40 }}>🎉</Text></View>
            <Text style={styles.successTitle}>¡Reserva Confirmada!</Text>
            <Text style={styles.successSub}>
              Tu vehículo estará listo en Barinas. Se ha enviado el resumen a tu correo.
            </Text>
            <View style={styles.codeContainer}>
              <Text style={styles.codeLabel}>Código de Reserva:</Text>
              <Text style={styles.codeText}>#BARI-{Math.floor(10000 + Math.random() * 90000)}</Text>
            </View>
            <TouchableOpacity
              style={styles.finishBtn}
              onPress={() => {
                setIsSuccessModalVisible(false);
                setSelectedCar(null);
              }}
            >
              <Text style={styles.finishBtnText}>Volver al Catálogo</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAF8F5' },
  header: { backgroundColor: '#F4BE1D', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 20, borderBottomLeftRadius: 24, borderBottomRightRadius: 24 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  logoText: { fontSize: 30, fontWeight: '900', color: '#1C1917', letterSpacing: 1.5 },
  tagline: { fontSize: 12, color: '#574203', fontWeight: '600', marginTop: 2 },
  cityBadge: { backgroundColor: '#1C1917', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 12 },
  cityBadgeText: { color: '#F4BE1D', fontSize: 12, fontWeight: 'bold' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 14, paddingHorizontal: 12, marginTop: 16, height: 46, elevation: 2 },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, color: '#1C1917' },
  categorySection: { marginTop: 16 },
  categoryScroll: { paddingHorizontal: 20 },
  categoryChip: { backgroundColor: '#EAE6DF', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, marginRight: 10 },
  categoryChipActive: { backgroundColor: '#1C1917' },
  categoryChipText: { fontSize: 13, fontWeight: '600', color: '#57534E' },
  categoryChipTextActive: { color: '#F4BE1D' },
  listContainer: { padding: 20, paddingBottom: 100 },
  carCard: { backgroundColor: '#FFFFFF', borderRadius: 20, marginBottom: 20, overflow: 'hidden', borderWidth: 1, borderColor: '#EFEBE4', elevation: 3 },
  cardImageContainer: { position: 'relative', width: '100%', height: 180 },
  carImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  categoryBadge: { position: 'absolute', top: 12, left: 12, backgroundColor: 'rgba(28, 25, 23, 0.85)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  categoryBadgeText: { color: '#F4BE1D', fontSize: 11, fontWeight: 'bold' },
  cardContent: { padding: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  carTitle: { fontSize: 18, fontWeight: '800', color: '#1C1917' },
  ratingBadge: { backgroundColor: '#FFFBEB', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 8 },
  ratingText: { fontSize: 12, fontWeight: 'bold', color: '#B45309' },
  specsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 12 },
  specBadge: { backgroundColor: '#F5F3FF', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  specText: { fontSize: 12, color: '#4C1D95', fontWeight: '500' },
  fuelBadge: { backgroundColor: '#FEF3C7' },
  fuelText: { fontSize: 12, color: '#92400E', fontWeight: '700' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#F5F5F4' },
  priceLabel: { fontSize: 11, color: '#78716C' },
  priceValue: { fontSize: 20, fontWeight: '900', color: '#1C1917' },
  priceUnit: { fontSize: 12, fontWeight: 'normal', color: '#78716C' },
  detailsBtn: { backgroundColor: '#F4BE1D', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  detailsBtnText: { color: '#1C1917', fontSize: 13, fontWeight: 'bold' },
  detailHeader: { position: 'relative', width: '100%', height: 260 },
  detailImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  backBtn: { position: 'absolute', top: 20, left: 20, backgroundColor: '#1C1917', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  backBtnText: { color: '#F4BE1D', fontWeight: 'bold', fontSize: 13 },
  detailCategoryBadge: { position: 'absolute', bottom: 16, left: 20, backgroundColor: 'rgba(28, 25, 23, 0.9)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  detailBody: { padding: 20, paddingBottom: 100 },
  detailTitleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  detailTitle: { fontSize: 24, fontWeight: '900', color: '#1C1917' },
  detailSubtitle: { fontSize: 13, color: '#78716C', marginTop: 2 },
  ratingBadgeLarge: { backgroundColor: '#FEF3C7', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10 },
  ratingTextLarge: { fontSize: 14, fontWeight: 'bold', color: '#92400E' },
  sectionHeader: { fontSize: 16, fontWeight: '800', color: '#1C1917', marginTop: 24, marginBottom: 12 },
  specsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridItem: { width: '47%', backgroundColor: '#FFFFFF', padding: 14, borderRadius: 14, borderWidth: 1, borderColor: '#EFEBE4' },
  highlightGridItem: { backgroundColor: '#FFFBEB', borderColor: '#FDE68A' },
  gridIcon: { fontSize: 20, marginBottom: 4 },
  gridLabel: { fontSize: 11, color: '#78716C' },
  gridValue: { fontSize: 13, fontWeight: '700', color: '#1C1917', marginTop: 2 },
  gridValueHighlight: { fontSize: 13, fontWeight: '800', color: '#B45309', marginTop: 2 },
  featuresContainer: { backgroundColor: '#FFFFFF', borderRadius: 14, padding: 14, borderWidth: 1, borderColor: '#EFEBE4' },
  featureItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  featureCheck: { color: '#D97706', fontWeight: 'bold', marginRight: 8 },
  featureText: { color: '#1C1917', fontSize: 13 },
  bottomBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', paddingHorizontal: 20, paddingVertical: 14, borderTopWidth: 1, borderTopColor: '#EFEBE4' },
  bottomPriceLabel: { fontSize: 11, color: '#78716C' },
  bottomPriceValue: { fontSize: 22, fontWeight: '900', color: '#1C1917' },
  reserveBtn: { backgroundColor: '#F4BE1D', paddingHorizontal: 24, paddingVertical: 12, borderRadius: 12 },
  reserveBtnText: { color: '#1C1917', fontWeight: '900', fontSize: 15 },

  // Perfil
  profileContainer: { flex: 1, padding: 20 },
  profileHeader: { alignItems: 'center', marginVertical: 20 },
  avatarContainer: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F4BE1D', justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontWeight: '900', color: '#1C1917' },
  profileName: { fontSize: 22, fontWeight: '900', color: '#1C1917' },
  profileEmail: { fontSize: 13, color: '#78716C', marginTop: 2 },
  verifiedBadge: { backgroundColor: '#DCFCE7', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, marginTop: 10 },
  verifiedText: { color: '#15803D', fontSize: 12, fontWeight: 'bold' },
  profileMenuSection: { marginTop: 10, paddingBottom: 100 },
  menuSectionTitle: { fontSize: 14, fontWeight: '800', color: '#78716C', marginTop: 16, marginBottom: 8 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 14, marginBottom: 8, borderWidth: 1, borderColor: '#EFEBE4' },
  menuItemText: { fontSize: 14, fontWeight: '600', color: '#1C1917' },
  menuArrow: { color: '#78716C', fontWeight: 'bold' },

  // Botón Flotante WhatsApp
  whatsappFloat: {
    position: 'absolute',
    bottom: 150,
    right: 20,
    backgroundColor: '#25D366',
    width: 54,
    height: 40,
    borderRadius: 27,
    justify: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  whatsappIcon: { fontSize: 26 },

  // Barra de Navegación Inferior
  tabBar: { flexDirection: 'row', height: 65, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderTopColor: '#EFEBE4', paddingBottom: 5 },
  tabItem: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  tabIcon: { fontSize: 20, opacity: 0.5 },
  tabIconActive: { opacity: 1 },
  tabLabel: { fontSize: 11, color: '#78716C', marginTop: 2 },
  tabLabelActive: { color: '#1C1917', fontWeight: 'bold' },

  // Modales
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, maxHeight: '85%' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#1C1917' },
  closeBtn: { fontSize: 20, color: '#78716C', padding: 4 },
  carSelectedName: { fontSize: 18, fontWeight: '700', color: '#1C1917' },
  pickupLocation: { fontSize: 12, color: '#78716C', marginTop: 4, marginBottom: 16 },
  fuelNoticeBox: { backgroundColor: '#FEF3C7', padding: 12, borderRadius: 12, marginBottom: 16, borderLeftWidth: 4, borderLeftColor: '#F4BE1D' },
  fuelNoticeTitle: { fontSize: 12, fontWeight: 'bold', color: '#92400E' },
  fuelNoticeText: { fontSize: 12, color: '#78350F', marginTop: 2 },
  labelGroup: { fontSize: 13, fontWeight: '700', color: '#1C1917', marginTop: 12, marginBottom: 8 },
  daysCounter: { flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 12 },
  counterBtn: { backgroundColor: '#F4BE1D', width: 36, height: 36, borderRadius: 18, justifyContent: 'center', alignItems: 'center' },
  counterBtnText: { fontSize: 20, fontWeight: 'bold', color: '#1C1917' },
  daysText: { fontSize: 16, fontWeight: 'bold', color: '#1C1917' },
  paymentOptions: { gap: 8, marginBottom: 16 },
  payOpt: { padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#EFEBE4' },
  payOptActive: { backgroundColor: '#FFFBEB', borderColor: '#F4BE1D' },
  payOptText: { fontSize: 13, fontWeight: '600', color: '#1C1917' },
  costBreakdown: { backgroundColor: '#FAF8F5', padding: 14, borderRadius: 12, marginVertical: 12 },
  costRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  costLabel: { fontSize: 13, color: '#78716C' },
  costValue: { fontSize: 13, fontWeight: '600', color: '#1C1917' },
  totalRow: { borderTopWidth: 1, borderTopColor: '#EFEBE4', paddingTop: 8, marginTop: 4 },
  totalLabel: { fontSize: 15, fontWeight: '800', color: '#1C1917' },
  totalValue: { fontSize: 18, fontWeight: '900', color: '#B45309' },
  confirmPayBtn: { backgroundColor: '#1C1917', paddingVertical: 14, borderRadius: 12, alignItems: 'center', marginTop: 10 },
  confirmPayBtnText: { color: '#F4BE1D', fontSize: 15, fontWeight: 'bold' },
  successBadge: { backgroundColor: '#FEF3C7', padding: 16, borderRadius: 50, marginBottom: 12 },
  successTitle: { fontSize: 22, fontWeight: '900', color: '#1C1917' },
  successSub: { fontSize: 13, color: '#78716C', textAlign: 'center', marginTop: 6, paddingHorizontal: 10 },
  codeContainer: { backgroundColor: '#FAF8F5', padding: 14, borderRadius: 12, alignItems: 'center', marginVertical: 16, width: '100%' },
  codeLabel: { fontSize: 12, color: '#78716C' },
  codeText: { fontSize: 20, fontWeight: '900', color: '#B45309', marginTop: 2 },
  finishBtn: { backgroundColor: '#F4BE1D', paddingVertical: 12, paddingHorizontal: 32, borderRadius: 12, marginTop: 8 },
  finishBtnText: { color: '#1C1917', fontWeight: 'bold', fontSize: 14 },
});