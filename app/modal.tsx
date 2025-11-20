import { Link, router } from 'expo-router';
import { StyleSheet, ScrollView, TouchableOpacity, View, Alert } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { cart, removeFromCart, updateQuantity, clearCart, total } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Carrinho vazio', 'Adicione itens ao carrinho antes de finalizar o pedido.');
      return;
    }

    Alert.alert(
      'Pedido realizado!',
      `Seu pedido no valor de R$ ${total.toFixed(2)} foi enviado para o restaurante.`,
      [
        {
          text: 'OK',
          onPress: () => {
            clearCart();
            router.back();
          },
        },
      ]
    );
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <Link href="/" asChild>
          <TouchableOpacity style={styles.closeButton}>
            <IconSymbol name="xmark.circle.fill" size={28} color="#666" />
          </TouchableOpacity>
        </Link>
        <ThemedText type="title" style={styles.headerTitle}>Carrinho</ThemedText>
        <View style={styles.placeholder} />
      </View>

      {cart.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <IconSymbol name="cart" size={80} color="#EA1D2C" />
          </View>
          <ThemedText style={styles.emptyText}>Seu carrinho está vazio</ThemedText>
          <ThemedText style={styles.emptySubtext}>
            Adicione itens deliciosos ao seu carrinho!
          </ThemedText>
          <Link href="/" asChild>
            <TouchableOpacity style={styles.shopButton}>
              <ThemedText style={styles.shopButtonText}>Explorar Restaurantes</ThemedText>
            </TouchableOpacity>
          </Link>
        </View>
      ) : (
        <>
          <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
            {cart.map((item) => (
              <View key={item.id} style={styles.cartItem}>
                <View style={styles.itemImageContainer}>
                  <ThemedText style={styles.itemEmoji}>🍽️</ThemedText>
                </View>
                <View style={styles.itemInfo}>
                  <ThemedText type="defaultSemiBold" style={styles.itemName}>{item.name}</ThemedText>
                  <ThemedText style={styles.itemDescription}>{item.description}</ThemedText>
                  <ThemedText type="defaultSemiBold" style={styles.itemPrice}>
                    R$ {item.price.toFixed(2)}
                  </ThemedText>
                </View>

                <View style={styles.itemActions}>
                  <View style={styles.quantityContainer}>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity - 1)}>
                      <IconSymbol name="minus.circle.fill" size={22} color="#EA1D2C" />
                    </TouchableOpacity>
                    <ThemedText style={styles.quantity}>{item.quantity}</ThemedText>
                    <TouchableOpacity
                      style={styles.quantityButton}
                      onPress={() => updateQuantity(item.id, item.quantity + 1)}>
                      <IconSymbol name="plus.circle.fill" size={22} color="#EA1D2C" />
                    </TouchableOpacity>
                  </View>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => removeFromCart(item.id)}>
                    <IconSymbol name="trash.fill" size={18} color="#FF3B30" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>

          <View style={styles.footer}>
            <View style={styles.totalContainer}>
              <ThemedText style={styles.totalLabel}>Total:</ThemedText>
              <ThemedText type="title" style={styles.totalAmount}>
                R$ {total.toFixed(2)}
              </ThemedText>
            </View>
            <TouchableOpacity style={styles.checkoutButton} onPress={handleCheckout}>
              <ThemedText style={styles.checkoutButtonText}>Finalizar Pedido</ThemedText>
              <IconSymbol name="arrow.right" size={20} color="#fff" style={{ marginLeft: 8 }} />
            </TouchableOpacity>
          </View>
        </>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  closeButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  placeholder: {
    width: 28,
  },
  scrollView: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#FFE5E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyText: {
    fontSize: 22,
    fontWeight: '700',
    marginTop: 8,
    color: '#333',
  },
  emptySubtext: {
    fontSize: 15,
    marginTop: 8,
    opacity: 0.6,
    textAlign: 'center',
    marginBottom: 32,
  },
  shopButton: {
    paddingHorizontal: 32,
    paddingVertical: 16,
    backgroundColor: '#EA1D2C',
    borderRadius: 12,
    shadowColor: '#EA1D2C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  shopButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  cartItem: {
    flexDirection: 'row',
    padding: 16,
    marginHorizontal: 20,
    marginVertical: 8,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  itemImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemEmoji: {
    fontSize: 32,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    marginBottom: 4,
  },
  itemDescription: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 6,
  },
  itemPrice: {
    color: '#EA1D2C',
    fontSize: 16,
    fontWeight: '700',
  },
  itemActions: {
    alignItems: 'flex-end',
    gap: 8,
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
  },
  quantityButton: {
    padding: 2,
  },
  quantity: {
    fontSize: 16,
    fontWeight: '700',
    minWidth: 24,
    textAlign: 'center',
  },
  removeButton: {
    padding: 8,
    backgroundColor: '#FFE5E5',
    borderRadius: 8,
  },
  footer: {
    padding: 20,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalAmount: {
    color: '#EA1D2C',
    fontSize: 24,
    fontWeight: '700',
  },
  checkoutButton: {
    backgroundColor: '#EA1D2C',
    padding: 18,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#EA1D2C',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  checkoutButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
