import { StyleSheet, ScrollView, View, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useCart } from '@/context/CartContext';

interface Order {
  id: string;
  date: string;
  items: Array<{ name: string; quantity: number; price: number }>;
  total: number;
  status: 'preparando' | 'a caminho' | 'entregue';
}

const mockOrders: Order[] = [
  {
    id: '1',
    date: '15/01/2024',
    items: [
      { name: 'Pizza Margherita', quantity: 2, price: 35.90 },
      { name: 'Coca-Cola', quantity: 1, price: 5.90 },
    ],
    total: 77.70,
    status: 'entregue',
  },
  {
    id: '2',
    date: '14/01/2024',
    items: [
      { name: 'Hambúrguer Clássico', quantity: 1, price: 24.90 },
      { name: 'Batata Frita', quantity: 1, price: 12.90 },
    ],
    total: 37.80,
    status: 'entregue',
  },
  {
    id: '3',
    date: '13/01/2024',
    items: [
      { name: 'Combinado Sushi', quantity: 1, price: 45.90 },
      { name: 'Temaki Salmão', quantity: 2, price: 18.90 },
    ],
    total: 83.70,
    status: 'a caminho',
  },
];

export default function OrdersScreen() {
  const { cart } = useCart();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparando':
        return '#FFA500';
      case 'a caminho':
        return '#4ECDC4';
      case 'entregue':
        return '#4CAF50';
      default:
        return '#999';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'preparando':
        return 'clock.fill';
      case 'a caminho':
        return 'bicycle';
      case 'entregue':
        return 'checkmark.circle.fill';
      default:
        return 'circle';
    }
  };

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title" style={styles.headerTitle}>Meus Pedidos</ThemedText>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {cart.length > 0 && (
          <View style={styles.currentOrderCard}>
            <View style={styles.cardHeader}>
              <View style={styles.cardHeaderLeft}>
                <IconSymbol name="clock.fill" size={20} color="#EA1D2C" />
                <ThemedText type="subtitle" style={styles.cardTitle}>
                  Pedido Atual
                </ThemedText>
              </View>
              <View style={[styles.statusBadge, { backgroundColor: '#FFE5E5' }]}>
                <ThemedText style={[styles.statusText, { color: '#EA1D2C' }]}>
                  Em andamento
                </ThemedText>
              </View>
            </View>
            
            {cart.map((item) => (
              <View key={item.id} style={styles.orderItem}>
                <View style={styles.orderItemImage}>
                  <ThemedText style={styles.orderItemEmoji}>🍽️</ThemedText>
                </View>
                <View style={styles.orderItemInfo}>
                  <ThemedText type="defaultSemiBold" style={styles.orderItemName}>
                    {item.name}
                  </ThemedText>
                  <ThemedText style={styles.orderItemDetails}>
                    {item.quantity}x R$ {item.price.toFixed(2)}
                  </ThemedText>
                </View>
                <ThemedText type="defaultSemiBold" style={styles.orderItemPrice}>
                  R$ {(item.price * item.quantity).toFixed(2)}
                </ThemedText>
              </View>
            ))}
            
            <View style={styles.totalContainer}>
              <ThemedText style={styles.totalLabel}>Total:</ThemedText>
              <ThemedText type="subtitle" style={styles.totalAmount}>
                R$ {cart.reduce((sum, item) => sum + item.price * item.quantity, 0).toFixed(2)}
              </ThemedText>
            </View>
          </View>
        )}

        <View style={styles.section}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Histórico de Pedidos
          </ThemedText>

          {mockOrders.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderCardHeader}>
                <View>
                  <ThemedText type="defaultSemiBold" style={styles.orderNumber}>
                    Pedido #{order.id}
                  </ThemedText>
                  <ThemedText style={styles.orderDate}>{order.date}</ThemedText>
                </View>
                <View style={[
                  styles.statusBadge,
                  { backgroundColor: getStatusColor(order.status) + '20' }
                ]}>
                  <IconSymbol 
                    name={getStatusIcon(order.status)} 
                    size={14} 
                    color={getStatusColor(order.status)} 
                  />
                  <ThemedText style={[
                    styles.statusText,
                    { color: getStatusColor(order.status) }
                  ]}>
                    {order.status}
                  </ThemedText>
                </View>
              </View>

              <View style={styles.orderItemsContainer}>
                {order.items.map((item, index) => (
                  <View key={index} style={styles.orderItemRow}>
                    <View style={styles.orderItemDot} />
                    <ThemedText style={styles.orderItemText}>
                      {item.quantity}x {item.name}
                    </ThemedText>
                    <ThemedText style={styles.orderItemPriceSmall}>
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </ThemedText>
                  </View>
                ))}
              </View>

              <View style={styles.orderFooter}>
                <ThemedText style={styles.orderTotalLabel}>Total:</ThemedText>
                <ThemedText type="defaultSemiBold" style={styles.orderTotal}>
                  R$ {order.total.toFixed(2)}
                </ThemedText>
              </View>
            </View>
          ))}

          {mockOrders.length === 0 && cart.length === 0 && (
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconContainer}>
                <IconSymbol name="tray" size={64} color="#EA1D2C" />
              </View>
              <ThemedText style={styles.emptyText}>Nenhum pedido ainda</ThemedText>
              <ThemedText style={styles.emptySubtext}>
                Faça seu primeiro pedido na aba Restaurantes!
              </ThemedText>
            </View>
          )}
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    paddingTop: 16,
  },
  sectionTitle: {
    paddingHorizontal: 20,
    marginBottom: 16,
    fontSize: 20,
    fontWeight: '700',
  },
  currentOrderCard: {
    marginHorizontal: 20,
    marginBottom: 24,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#EA1D2C',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  orderCard: {
    marginHorizontal: 20,
    marginBottom: 16,
    padding: 20,
    borderRadius: 16,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  orderCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  orderNumber: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 4,
  },
  orderDate: {
    fontSize: 13,
    opacity: 0.6,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  orderItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  orderItemImage: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  orderItemEmoji: {
    fontSize: 24,
  },
  orderItemInfo: {
    flex: 1,
  },
  orderItemName: {
    fontSize: 15,
    marginBottom: 4,
  },
  orderItemDetails: {
    fontSize: 12,
    opacity: 0.6,
  },
  orderItemPrice: {
    fontSize: 16,
    color: '#EA1D2C',
    fontWeight: '700',
  },
  orderItemsContainer: {
    marginBottom: 16,
  },
  orderItemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  orderItemDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#EA1D2C',
  },
  orderItemText: {
    flex: 1,
    fontSize: 14,
  },
  orderItemPriceSmall: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  orderTotalLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  orderTotal: {
    fontSize: 18,
    color: '#EA1D2C',
    fontWeight: '700',
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 2,
    borderTopColor: '#EA1D2C',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
  },
  totalAmount: {
    fontSize: 22,
    color: '#EA1D2C',
    fontWeight: '700',
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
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
    fontSize: 20,
    fontWeight: '700',
    marginTop: 8,
    color: '#333',
  },
  emptySubtext: {
    fontSize: 15,
    marginTop: 8,
    opacity: 0.6,
    textAlign: 'center',
  },
});
