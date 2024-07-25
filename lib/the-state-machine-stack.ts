import * as cdk from '@aws-cdk/core';
import lambda = require('@aws-cdk/aws-lambda');
import apigw = require('@aws-cdk/aws-apigateway');
import sfn = require('@aws-cdk/aws-stepfunctions');
import tasks = require('@aws-cdk/aws-stepfunctions-tasks');
import { Effect, PolicyDocument, PolicyStatement, Role, ServicePrincipal } from '@aws-cdk/aws-iam';
import * as path from 'path';
import { NodejsFunction, NodejsFunctionProps } from '@aws-cdk/aws-lambda-nodejs';
import { LogRetention } from '@aws-cdk/aws-logs';

export class TheStateMachineStack extends cdk.Stack {
  private api: apigw.RestApi;

  private booksResource: apigw.Resource;
  private bookResource: apigw.Resource;
  private getBooks: lambda.Function;


  constructor(scope: cdk.Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    this.api = new apigw.RestApi(this, 'Card-Catalog-Api', {
      defaultCorsPreflightOptions: {
        allowOrigins: apigw.Cors.ALL_ORIGINS,
        allowMethods: apigw.Cors.ALL_METHODS,
      },
      deployOptions: {
        loggingLevel: apigw.MethodLoggingLevel.INFO,
        dataTraceEnabled: true
      }
    });

    this.createLambdas();
    this.createApiResources();

  }


  private createLambdas() {
    const lambdaAppDir = path.resolve(__dirname, '../src/lambdas');

    const sourceLocationParams: NodejsFunctionProps = {
      projectRoot: lambdaAppDir,
      entry: path.join(lambdaAppDir, 'books/getBooks.js'),
      depsLockFilePath: path.join(lambdaAppDir, '/package-lock.json'),
    }

    const commonLambdaParams = {
      runtime: lambda.Runtime.NODEJS_16_X,
      timeout: cdk.Duration.seconds(30),
    };

    const commmonLambdaEnvironment = {
      connectionString: `mongodb+srv://LambdaUser:MongoPW@testdb.rcjcjsq.mongodb.net/?retryWrites=true&w=majority&appName=TestDB`
    };

    this.getBooks = new NodejsFunction(this, 'getBooks', {
      ...sourceLocationParams,
      ...commonLambdaParams,
      environment: {
        ...commmonLambdaEnvironment,
      },
    });
  }




  private createApiResources(): void {
    this.booksResource = this.api.root.addResource('books');
    this.bookResource = this.booksResource.addResource('{id}');

    this.booksResource.addMethod('GET', new apigw.LambdaIntegration(this.getBooks));
  }

}




