import { Db, MongoClient } from 'mongodb';
import { Book } from '../models/book';


export class Dbservice {
  private connectionString: string;
  private client: MongoClient;
  private database: Db;

  constructor() {
    console.log('Process.env', process.env);
    this.connectionString = process.env.connectionString || '';
    console.log('CS', this.connectionString);
    this.client = new MongoClient(this.connectionString);
    this.database = this.client.db('catalogDB');
    //const movies = database.collection('movies');
  }

  public async getBooks(): Promise<Book[]> {
    const books = this.database.collection<Book>('books');
    const query = books.find().toArray();

    return query;
  }
}
