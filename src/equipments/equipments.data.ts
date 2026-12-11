
// กำหนด Interface สำหรับระบุรูปแบบข้อมูลของอุปกรณ์
export interface Equipment {
  id: number; // รหัสอุปกรณ์
  name: string; // ชื่ออุปกรณ์
  type: 'camera' | 'laptop' | 'sensor' | 'projector'; // ประเภทอุปกรณ์
  status: 'available' | 'borrowed' | 'repair'; // สถานะอุปกรณ์
  pricePerDay: number; // ราคาเช่าต่อวัน
  year: number; // ปีของอุปกรณ์
}

// สร้าง Array ชื่อ equipments สำหรับเก็บข้อมูลอุปกรณ์เริ่มต้นจำนวน 10 รายการ
// กำหนดให้ข้อมูลทุกชิ้นต้องมีรูปแบบตรงกับ Interface Equipment
export const equipments: Equipment[] = [
  {
    id: 1,
    name: 'Canon EOS R50',
    type: 'camera',
    status: 'available',
    pricePerDay: 300,
    year: 2567,
  },
  {
    id: 2,
    name: 'Sony A6400',
    type: 'camera',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2565,
  },
  {
    id: 3,
    name: 'MacBook Air M2',
    type: 'laptop',
    status: 'available',
    pricePerDay: 500,
    year: 2566,
  },
  {
    id: 4,
    name: 'Dell Latitude',
    type: 'laptop',
    status: 'repair',
    pricePerDay: 350,
    year: 2564,
  },
  {
    id: 5,
    name: 'Temperature Sensor',
    type: 'sensor',
    status: 'available',
    pricePerDay: 100,
    year: 2563,
  },
  {
    id: 6,
    name: 'Arduino Sensor Kit',
    type: 'sensor',
    status: 'borrowed',
    pricePerDay: 150,
    year: 2565,
  },
  {
    id: 7,
    name: 'Epson Projector',
    type: 'projector',
    status: 'available',
    pricePerDay: 250,
    year: 2562,
  },
  {
    id: 8,
    name: 'BenQ Projector',
    type: 'projector',
    status: 'repair',
    pricePerDay: 300,
    year: 2561,
  },
  {
    id: 9,
    name: 'Nikon Z50',
    type: 'camera',
    status: 'available',
    pricePerDay: 450,
    year: 2568,
  },
  {
    id: 10,
    name: 'HP Pavilion',
    type: 'laptop',
    status: 'borrowed',
    pricePerDay: 400,
    year: 2567,
  },
];
