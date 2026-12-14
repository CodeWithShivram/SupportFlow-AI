
const cdk = require('aws-cdk-lib')
const lambda = require('aws-cdk-lib/aws-lambda')
const logs = require('aws-cdk-lib/aws-logs')
const { NodejsFunction } = require(
  'aws-cdk-lib/aws-lambda-nodejs'
)
const path = require('node:path')

class InfrastructureStack extends cdk.Stack {
  constructor(scope, id, props) {
    super(scope, id, props)

    const logGroup = new logs.LogGroup(
      this,
      'BackendLogs',
      {
        retention: logs.RetentionDays.ONE_WEEK,
        removalPolicy: cdk.RemovalPolicy.DESTROY
      }
    )

    const backend = new NodejsFunction(
      this,
      'BackendFunction',
      {
        functionName: 'supportflow-backend',
        runtime: lambda.Runtime.NODEJS_24_X,

        entry: path.join(
          __dirname,
          '../../backend/src/lambda.js'
        ),

        depsLockFilePath: path.join(
          __dirname,
          '../../package-lock.json'
        ),

        handler: 'handler',
        memorySize: 128,
        timeout: cdk.Duration.seconds(10),
        reservedConcurrentExecutions: 2,

        logGroup,

        environment: {
          NODE_ENV: 'production',
          FRONTEND_URL: 'http://localhost:5173'
        },

        bundling: {
          minify: true,
          sourceMap: false,
          target: 'node24'
        }
      }
    )

    const functionUrl = backend.addFunctionUrl({
      authType: lambda.FunctionUrlAuthType.NONE
    })

    new cdk.CfnOutput(this, 'BackendUrl', {
      value: functionUrl.url
    })
  }
}

module.exports = { InfrastructureStack }
