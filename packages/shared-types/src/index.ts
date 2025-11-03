export interface CylinderOption {
  kg: number;
  value: string;
  image: string;
  label: string;
}

export interface CartItem {
  id: string;
  cylinder: CylinderOption;
  quantity: number;
  deliveryType: 'standard' | 'express';
  deliveryFee: number;
  itemPrice: number;
}

export interface User {
    id: number;
    name: string;
    email: string;
    phone?: string;
    readonly: boolean;
    administrator: boolean;
    map: string;
    latitude: number;
    longitude: number;
    zoom: number;
    twelveHourFormat: boolean;
    coordinateFormat: string;
    disabled: boolean;
    expirationTime: string | null;
    deviceLimit: number;
    userLimit: number;
    deviceReadonly: boolean;
    limitCommands: boolean;
    poid: any; // Adjust type as needed
}

export interface Device {
  id: number;
  name: string;
  uniqueId: string;
  status: string;
  lastUpdate: string; // ISO 8601 format
  positionId: number;
  groupId: number;
  phone: string;
  model: string;
  contact: string;
  category: string | null;
  disabled: boolean;
}

export interface Position {
  id: number;
  deviceId: number;
  protocol: string;
  serverTime: string; // ISO 8601 format
  deviceTime: string; // ISO 8601 format
  fixTime: string; // ISO 8601 format
  outdated: boolean;
  valid: boolean;
  latitude: number;
  longitude: number;
  altitude: number;
  speed: number;
  course: number;
  address: string | null;
  accuracy: number;
  network: any; // This can be a complex object
}

export interface OrderDetails {
  cartItems: CartItem[]; // Now using the specific CartItem interface
  totalAmount: number;
  paymentMethod: 'bankTransfer' | 'cash';
}