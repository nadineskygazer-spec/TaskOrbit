# TaskOrbit

![TaskOrbit Logo](./taskorbit.png)

A Trello-like Task & Project Management App built with React Native and AWS Serverless architecture.

## Features
- Create, manage, and track projects and tasks
- Assign deadlines and receive reminders
- Attach files (docs/images) to tasks (stored in S3)
- Real-time updates and notifications
- Secure authentication for teams and admins (Cognito)
- Global low-latency access (CloudFront)

## AWS Architecture
### Frontend
- **React Native** app (mobile)
- **S3**: Hosts web assets (if web version needed)
- **CloudFront**: CDN for fast global access

### Backend (Serverless)
- **API Gateway**: Exposes REST endpoints
- **AWS Lambda**: Handles CRUD operations, reminders, notifications
- **DynamoDB**: NoSQL database for projects, tasks, users
- **S3**: Stores file attachments
- **Cognito**: User authentication (teams/admins)
- **SNS/SES**: Sends deadline alerts
- **IAM**: Manages roles and permissions
- **CloudWatch**: Logs and monitors API activity

## Folder Structure
```
TaskOrbit/
├── backend/        # AWS Lambda, API Gateway, DynamoDB configs
├── frontend/       # React Native app source code
├── .github/
│   └── copilot-instructions.md
└── README.md
```

## Setup & Deployment
### Prerequisites
- Node.js & npm
- AWS CLI configured
- AWS account with permissions for Lambda, API Gateway, DynamoDB, S3, Cognito, SNS/SES

### 1. Frontend (React Native)
```sh
cd frontend
npx react-native init TaskOrbit
# Add navigation, UI libraries, AWS Amplify for Cognito/S3 integration
```

### 2. Backend (Serverless API)
- Use AWS SAM or Serverless Framework to scaffold Lambda/API Gateway/DynamoDB
```sh
cd backend
sam init # or serverless create --template aws-nodejs
```
- Define Lambda functions for CRUD, reminders, notifications
- Set up DynamoDB tables for projects, tasks, users
- Configure API Gateway endpoints
- Integrate Cognito for authentication
- Set up S3 for file uploads
- Use SNS/SES for alerts

### 3. Deployment
- Deploy backend using AWS SAM/Serverless
- Deploy frontend (mobile) via app stores; web assets to S3 + CloudFront

## Security & Best Practices
- Use IAM roles for least privilege
- Secure API endpoints with Cognito & resource policies
- Monitor with CloudWatch

## Learning Outcomes
- Scalable, event-driven serverless design
- API Gateway + Lambda for stateless execution
- DynamoDB best practices
- Secure APIs with IAM & Cognito

## Notes
- Replace placeholder configs with your AWS resources
- See `.github/copilot-instructions.md` for development workflow

---
