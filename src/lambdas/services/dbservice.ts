import { Db, MongoClient, ObjectId } from "mongodb";
import { Book } from "../models/book";

export class Dbservice {
  private connectionString: string;
  private client: MongoClient;
  private database: Db;

  constructor() {
    console.log("Process.env", process.env);
    this.connectionString = process.env.connectionString || "";
    console.log("CS", this.connectionString);
    this.client = new MongoClient(this.connectionString);
    this.database = this.client.db("catalogDB");
  }

  public async getBooks(): Promise<Book[]> {
    const books = this.database.collection<Book>("books");
    const query = books.find().toArray();

    return query;
  }

  public async addBook(newBook: Book): Promise<Book[]> {
    const books = this.database.collection<Book>("books");
    await books.insertOne(newBook);
    const query = books.find().toArray();

    return query;
  }

  public async editBook(targetID: string, editedBook: Book): Promise<Book[]> {
    const books = this.database.collection<Book>("books");

    await books.updateOne(
      { _id: new ObjectId(targetID) }, //filter - defines what object(s) to update
      {
        $set: {
          //update - the actual change to make
          title: editedBook.title,
          createdTime: editedBook.createdTime,
          era: editedBook.era,
          memory: editedBook.memory,
          notes: editedBook.notes,
          principle: editedBook.principle,
          requirement: editedBook.requirement,
        },
      }
    );
    const query = books.find().toArray();

    return query;
  }

  public async deleteBook(targetID: string): Promise<Book[]> {
    const books = this.database.collection<Book>("books");

    await books.deleteOne({ _id: new ObjectId(targetID) });

    const query = books.find().toArray();

    return query;
  }
}
