-- เพิ่มฟิลด์ใหม่แบบชั่วคราว
ALTER TABLE `equipments`
  ADD COLUMN `assetCode` VARCHAR(20) NULL,
  ADD COLUMN `category` VARCHAR(30) NULL,
  ADD COLUMN `stock` INTEGER NOT NULL DEFAULT 0;

-- เติมรหัสอุปกรณ์ให้ข้อมูลเดิม โดยใช้ ID สร้างรหัสที่ไม่ซ้ำกัน
UPDATE `equipments`
SET
  `assetCode` = CONCAT('EQ-', LPAD(`id`, 4, '0')),
  `category` = `type`;

-- เมื่อเติมข้อมูลครบแล้ว กำหนด category เป็น NOT NULL
ALTER TABLE `equipments`
  MODIFY COLUMN `category` VARCHAR(30) NOT NULL;

-- สร้าง Unique Index เพื่อป้องกัน assetCode ซ้ำ
CREATE UNIQUE INDEX `equipments_assetCode_key`
ON `equipments`(`assetCode`);
