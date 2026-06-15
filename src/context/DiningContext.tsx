import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';

import {
  DINING_MENU,
  type DiningMenuItem,
} from '../data/dining';

export type CartLine = {
  item: DiningMenuItem;
  quantity: number;
};

export type DiningOrder = {
  id: string;
  items: CartLine[];
  totalPrice: number;
  pickupTime: string;
  roomNumber: string;
  notes: string;
  status: 'ORDER SENT';
};

type PlaceOrderInput = {
  pickupTime: string;
  roomNumber: string;
  notes: string;
};

type DiningContextValue = {
  cart: CartLine[];
  orders: DiningOrder[];
  totalItems: number;
  totalPrice: number;
  pickupTime: string;
  roomNumber: string;
  notes: string;
  addItem: (itemId: string) => void;
  setPickupTime: (value: string) => void;
  setRoomNumber: (value: string) => void;
  setNotes: (value: string) => void;
  placeOrder: (input: PlaceOrderInput) => void;
  clearCart: () => void;
};

const DiningContext = createContext<DiningContextValue | null>(null);

export function DiningProvider({children}: {children: React.ReactNode}) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [pickupTime, setPickupTime] = useState('');
  const [roomNumber, setRoomNumber] = useState('');
  const [notes, setNotes] = useState('');
  const [orders, setOrders] = useState<DiningOrder[]>([]);

  const addItem = useCallback((itemId: string) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
  }, []);

  const clearCart = useCallback(() => {
    setQuantities({});
    setPickupTime('');
    setRoomNumber('');
    setNotes('');
  }, []);

  const cart = useMemo(
    () =>
      DINING_MENU.flatMap(item => {
        const quantity = quantities[item.id] ?? 0;
        if (quantity === 0) {
          return [];
        }
        return [{item, quantity}];
      }),
    [quantities],
  );

  const totalItems = useMemo(
    () => cart.reduce((sum, line) => sum + line.quantity, 0),
    [cart],
  );

  const totalPrice = useMemo(
    () => cart.reduce((sum, line) => sum + line.item.price * line.quantity, 0),
    [cart],
  );

  const placeOrder = useCallback(
    (input: PlaceOrderInput) => {
      if (cart.length === 0) {
        return;
      }

      const order: DiningOrder = {
        id: `${Date.now()}`,
        items: cart.map(line => ({...line})),
        totalPrice,
        pickupTime: input.pickupTime || '9:00 AM',
        roomNumber: input.roomNumber || '214',
        notes: input.notes,
        status: 'ORDER SENT',
      };

      setOrders(current => [order, ...current]);
      setQuantities({});
      setPickupTime('');
      setRoomNumber('');
      setNotes('');
    },
    [cart, totalPrice],
  );

  const value = useMemo(
    () => ({
      cart,
      orders,
      totalItems,
      totalPrice,
      pickupTime,
      roomNumber,
      notes,
      addItem,
      setPickupTime,
      setRoomNumber,
      setNotes,
      placeOrder,
      clearCart,
    }),
    [
      cart,
      orders,
      totalItems,
      totalPrice,
      pickupTime,
      roomNumber,
      notes,
      addItem,
      placeOrder,
      clearCart,
    ],
  );

  return (
    <DiningContext.Provider value={value}>{children}</DiningContext.Provider>
  );
}

export function useDining() {
  const context = useContext(DiningContext);
  if (!context) {
    throw new Error('useDining must be used within DiningProvider');
  }
  return context;
}
