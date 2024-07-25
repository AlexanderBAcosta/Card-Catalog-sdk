export class Response<T = void> {
  statusCode: number;
  headers: any;
  body?: string;

  constructor(statusCode: number, body?: T) {
    this.statusCode = statusCode;
    this.body = JSON.stringify(body);
    this.headers = {
        "Access-Control-Allow-Headers" : "Content-Type",
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET,POST"
    };
  }
}
