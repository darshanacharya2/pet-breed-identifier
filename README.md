Pet Breed Identifier 🐾
Upload any pet photo and receive a complete breed profile—including personality traits, care guides, fun facts, and more. Powered by AI, this application helps pet owners and animal lovers instantly identify and learn about different pet breeds.

🚀 Features
Photo Upload: Simple and intuitive interface to upload pet photos.
AI-Powered Identification: Uses the Anthropic Claude API to analyze the image and identify the breed.
Comprehensive Profiles: Get detailed information including:
Breed Name
Personality traits
Care and grooming guides
Fun facts
Modern Tech Stack: Fast, responsive frontend paired with a robust API backend.
🛠️ Technologies Used
Frontend
React 18 - UI Library
Vite - Fast frontend build tool
CSS / Styling - Modern responsive design
Backend
Node.js & Express - RESTful API server
Multer - Middleware for handling multipart/form-data (image uploads)
Anthropic SDK - Integration with Claude AI for image analysis
Express Rate Limit - API protection
📂 Project Structure
text

pet-breed-identifier/
├── frontend/                  # React + Vite application
│   ├── src/                   # React components and styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── backend/                   # Node.js + Express API server
│   ├── src/                   # Server source code (index.js, routes)
│   ├── .env.example           # Example environment variables
│   └── package.json
└── README.md                  # Project documentation
💻 Getting Started
Prerequisites
Node.js (v16 or higher recommended)
An API Key from Anthropic
Backend Setup
Navigate to the backend directory:
bash

cd backend
Install dependencies:
bash

npm install
Set up environment variables:
Copy .env.example to .env:
bash

cp .env.example .env
Add your Anthropic API key to the .env file:
env

ANTHROPIC_API_KEY=your_api_key_here
PORT=3000
Start the backend development server:
bash

npm run dev
Frontend Setup
Open a new terminal and navigate to the frontend directory:
bash

cd frontend
Install dependencies:
bash

npm install
Start the frontend development server:
bash

npm run dev
Open your browser and navigate to the local URL provided by Vite (usually http://localhost:5173).
🤝 Contributing
Contributions are welcome! If you'd like to improve the app or add new features, please fork the repository and create a pull request.

📝 License
This project is open-source and available for educational and personal use.
