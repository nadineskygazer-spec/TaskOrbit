const AWS = require('aws-sdk');
const sns = new AWS.SNS();

exports.handler = async (event) => {
  // This Lambda is triggered for deadline reminders
  const { taskId, userId, deadline } = event;
  const message = `Task ${taskId} for user ${userId} is due at ${deadline}`;
  await sns.publish({
    TopicArn: process.env.SNS_TOPIC_ARN,
    Message: message
  }).promise();
  return { statusCode: 200, body: 'Reminder sent.' };
};
