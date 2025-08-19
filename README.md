# Express JWT Authentication API

This is a simple Express.js API for user signup, sign-in, and content management with JWT authentication.

## Features
- User signup with username and password
- User sign-in to receive a JWT token
- Protected routes for managing content (add, delete)
- Public route to get brain content by share link

## Installation

1. Clone the repository:
git clone <repository-url>

text

2. Navigate to the project directory:
cd <project-directory>

text

3. Install dependencies:
npm install

text

4. Make sure you have MongoDB running and configured properly.

5. Set up environment variables (e.g. JWT secret, MongoDB URL) as needed. You can create a `.env` file.

## Usage

1. Start the server:
npm start

text
Or:
node index.js

text

2. The API will run on http://localhost:3000

## API Endpoints

- `POST /api/v1/signup`  
Sign up a new user.  
Request body:  
{
"Username": "yourUsername",
"password": "yourPassword"
}

text

- `POST /api/v1/signIn`  
Sign in a user and receive a JWT token.  
Request body:  
{
"Username": "yourUsername",
"password": "yourPassword"
}

text

- `POST /api/v1/content`  
Add content. (Requires authentication)  

- `DELETE /api/v1/content`  
Delete content. (Requires authentication)  

- `GET /api/v1/brain/:sharelink`  
Get brain content by share link.

## Notes

- Passwords should be hashed before storing (not implemented in the current code).
- Authentication middleware should be used to protect content routes.
- JWT secret key and database URL must be configured.

## License

This project is open source and available under the [MIT License](LICENSE).
