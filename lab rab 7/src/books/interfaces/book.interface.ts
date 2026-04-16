export interface Book {
  id: string;
  title: string;
  author: string;
  genre?: string;
  pages?: number;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}
