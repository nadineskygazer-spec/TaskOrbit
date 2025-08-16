const AWS = require('aws-sdk');
const dynamo = new AWS.DynamoDB.DocumentClient();

exports.handler = async (event) => {
  const method = event.httpMethod;
  const body = event.body ? JSON.parse(event.body) : {};
  let response;
  switch (method) {
    case 'GET':
      // List tasks
      response = await dynamo.scan({ TableName: process.env.TASKS_TABLE }).promise();
      return { statusCode: 200, body: JSON.stringify(response.Items) };
    case 'POST':
      // Create task
      const newTask = { ...body, taskId: Date.now().toString() };
      await dynamo.put({ TableName: process.env.TASKS_TABLE, Item: newTask }).promise();
      return { statusCode: 201, body: JSON.stringify(newTask) };
    case 'PUT':
      // Update task
      await dynamo.update({
        TableName: process.env.TASKS_TABLE,
        Key: { taskId: body.taskId },
        UpdateExpression: 'set #name = :name, #status = :status',
        ExpressionAttributeNames: { '#name': 'name', '#status': 'status' },
        ExpressionAttributeValues: { ':name': body.name, ':status': body.status }
      }).promise();
      return { statusCode: 200, body: JSON.stringify(body) };
    case 'DELETE':
      // Delete task
      await dynamo.delete({ TableName: process.env.TASKS_TABLE, Key: { taskId: body.taskId } }).promise();
      return { statusCode: 204 };
    default:
      return { statusCode: 405, body: 'Method Not Allowed' };
  }
};
