import { Int32, ObjectId, Timestamp } from "mongodb";

export interface Book {
  _id: ObjectId | null;
  title: string;
  createdTime: Timestamp;
  era: string;
  memory: string;
  notes: string;
  principle: string;
  requirement: number;
}
