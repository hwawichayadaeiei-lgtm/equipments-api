import {
  IsString,
  MinLength,
  IsInt,
  Min,
  Max,
} from 'class-validator';

export class ValidationTestDto {
  @IsString({ message: 'title ต้องเป็นข้อความ' })
  @MinLength(1, { message: 'title ห้ามเป็นค่าว่าง' })
  title!: string;

  @IsInt({ message: 'price ต้องเป็นจำนวนเต็ม' })
  @Min(0, { message: 'price ต้องไม่ติดลบ' })
  @Max(10000, { message: 'price ต้องไม่เกิน 10000' })
  price!: number;
}
