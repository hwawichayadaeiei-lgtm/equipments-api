export class UpdateBookDto { //แก้ไขข้อมูล

    title?: string;  // ? เครื่องหมายอันนี้คือไม่จำเป็นต้องมี ออปชั่นครบทั้ง 5 ตัวก็ได้ หรือมีแค่ตัวเดียวก็ได้

    author?: string;

    category?: string;

    price?: number;

    year?: number;

}