const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
  const method = event.httpMethod;
  const body = event.body ? JSON.parse(event.body) : {};
  let response;
  switch (method) {
    case 'GET':
      response = await dynamo.scan({ TableName: process.env.USERS_TABLE }).promise();
      return { statusCode: 200, body: JSON.stringify(response.Items) };
    case 'POST':
      const newUser = { ...body, userId: Date.now().toString() };
      await dynamo.put({ TableName: process.env.USERS_TABLE, Item: newUser }).promise();
      return { statusCode: 201, body: JSON.stringify(newUser) };
    case 'PUT':
      await dynamo.update({
        TableName: process.env.USERS_TABLE,
        Key: { userId: body.userId },
        UpdateExpression: 'set #name = :name',
        ExpressionAttributeNames: { '#name': 'name' },
        ExpressionAttributeValues: { ':name': body.name }
      }).promise();
      return { statusCode: 200, body: JSON.stringify(body) };
    case 'DELETE':
      await dynamo.delete({ TableName: process.env.USERS_TABLE, Key: { userId: body.userId } }).promise();
      return { statusCode: 204 };
    default:
      return { statusCode: 405, body: 'Method Not Allowed' };
  }
};
