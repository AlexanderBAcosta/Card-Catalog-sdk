import { Event } from "@aws-cdk/aws-stepfunctions-tasks";
import { Book } from "../models/book";
import { Response } from "../models/response";
import { Dbservice } from "../services/dbservice";
import { APIGatewayEvent } from "aws-lambda";

let dbService: Dbservice;

export async function handler(event: APIGatewayEvent): Promise<Response<Book[]>> {
  dbService = dbService ?? new Dbservice();

  let body: Book;
  let _id: string;

  try {
    body = JSON.parse(event.body!) as Book;
  } catch {
    console.log("object not a Book");
    return new Response(400, "Object not a Book");
  }

  try {
    _id = event.pathParameters!.id!;
  } catch {
    console.log("path parameter not set");
    return new Response(400, "path parameter not set");
  }

  const books = await dbService.editBook(_id, body);

  return new Response<Book[]>(200, books);
}
