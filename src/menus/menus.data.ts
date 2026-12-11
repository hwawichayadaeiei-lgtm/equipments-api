export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวกะเพราไก่', shop: 'ร้านตามสั่งป้าแดง', category: 'rice', price: 50, spicyLevel: 3 },
  { id: 2, name: 'ข้าวผัดหมู', shop: 'ร้านตามสั่งป้าแดง', category: 'rice', price: 45, spicyLevel: 1 },
  { id: 3, name: 'Chicken Rice', shop: 'ร้านข้าวมันไก่', category: 'rice', price: 55, spicyLevel: 0 },
  { id: 4, name: 'ก๋วยเตี๋ยวหมู', shop: 'ร้านก๋วยเตี๋ยวลุง', category: 'noodle', price: 50, spicyLevel: 1 },
  { id: 5, name: 'ผัดไทย', shop: 'ร้านก๋วยเตี๋ยวลุง', category: 'noodle', price: 60, spicyLevel: 2 },
  { id: 6, name: 'ก๋วยเตี๋ยวต้มยำ', shop: 'ร้านก๋วยเตี๋ยวลุง', category: 'noodle', price: 65, spicyLevel: 4 },
  { id: 7, name: 'ชาเย็น', shop: 'ร้านเครื่องดื่มสดชื่น', category: 'drink', price: 30, spicyLevel: 0 },
  { id: 8, name: 'น้ำมะนาว', shop: 'ร้านเครื่องดื่มสดชื่น', category: 'drink', price: 25, spicyLevel: 0 },
  { id: 9, name: 'บัวลอย', shop: 'ร้านขนมหวาน', category: 'dessert', price: 35, spicyLevel: 0 },
  { id: 10, name: 'ลอดช่อง', shop: 'ร้านขนมหวาน', category: 'dessert', price: 30, spicyLevel: 0 },
];
