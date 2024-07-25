import { Book } from '../models/book';
import { Response } from '../models/response';
import { Dbservice } from '../services/dbservice';

let dbService: Dbservice;

export async function handler(): Promise<Response<Book[]>> {
  dbService = dbService ?? new Dbservice();

  const books = await dbService.getBooks();

  return new Response<Book[]>(200, books);
}
