import type { Equipment } from "../types";
import "./EquipmentRow.css";
// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
//
interface RowProps {
  item: Equipment;
}
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void
//   - ปุ่มเรียกฟังก์ชันที่รับมา เช่น onClick={() => onBorrow(item.id)}

export function EquipmentRow({item}: RowProps) {
  const free = item.status === "available";
  const statusText = free ? "ว่าง" : `${item.borrowedBy ?? "มีผู้"}ยืม`;
  //return <li>ยังไม่ได้เขียน (CP1)</li>;
  return (
    <li className={free ? "row free" : "row busy"}>
      <span>
        {item.name} · {statusText}
      </span>{" "}
      <button type="button">{free ? "ยืม" : "คืน"}</button>{" "}
      <button type="button">ลบ</button>
    </li>
  );
}
