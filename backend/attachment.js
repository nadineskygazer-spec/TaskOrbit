const AWS = require('aws-sdk');
const s3 = new AWS.S3();

exports.handler = async (event) => {
  // Handles file uploads to S3
  const { fileName, fileContent } = JSON.parse(event.body);
  await s3.putObject({
    Bucket: 'taskorbit-attachments',
    Key: fileName,
    Body: Buffer.from(fileContent, 'base64'),
    ContentType: 'application/octet-stream'
  }).promise();
  return { statusCode: 200, body: 'File uploaded.' };
};
