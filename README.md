# 🐾 Pet Breed Identifier

Upload any pet photo and receive a complete breed profile, including personality traits, care guides, fun facts, and more. Powered by AI, this application helps pet owners and animal lovers instantly identify and learn about different pet breeds.

---

## 🚀 Features

### 📸 Photo Upload
Simple and intuitive interface for uploading pet photos.

### 🤖 AI-Powered Breed Identification
Uses the Anthropic Claude API to analyze images and identify pet breeds accurately.

### 📖 Comprehensive Breed Profiles
Get detailed information about the detected breed, including:

- Breed Name
- Personality Traits
- Care & Grooming Guide
- Fun Facts
- General Breed Information

### ⚡ Modern Tech Stack
Fast, responsive frontend combined with a powerful backend API for seamless performance.

---

## 🛠️ Technologies Used

### Frontend
- React 18
- Vite
- CSS3
- Responsive UI Design

### Backend
- Node.js
- Express.js
- Multer (File Upload Handling)
- Anthropic SDK (Claude API Integration)
- Express Rate Limit (API Security & Protection)

---

## 📂 Project Structure

```text
pet-breed-identifier/
├── frontend/
│   ├── src/                   # React components, hooks, and styles
│   ├── public/
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/                   # Express server, routes, controllers
│   ├── .env.example           # Sample environment variables
│   ├── package.json
│   └── uploads/
│
└── README.md
```

---

## 💻 Getting Started

### Prerequisites

Before running the application, ensure you have:

- Node.js (v16 or later)
- npm or yarn
- Anthropic API Key

---

## 🔧 Backend Setup

### 1. Navigate to the backend directory

```bash
cd backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Add your Anthropic API key to the `.env` file:

```env
ANTHROPIC_API_KEY=your_api_key_here
PORT=3000
```

### 4. Start the backend server

```bash
npm run dev
```

The API server will start on:

```text
http://localhost:3000
```

---

## 🎨 Frontend Setup

### 1. Navigate to the frontend directory

```bash
cd frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Vite will provide a local development URL, typically:

```text
http://localhost:5173
```

Open the URL in your browser to start using the application.

---

## 🔍 How It Works

1. Upload a pet image through the frontend.
2. The image is sent to the Express backend.
3. The backend processes the image and sends it to the Anthropic Claude API.
4. Claude analyzes the image and identifies the breed.
5. A detailed breed profile is generated and displayed to the user.

---

## 🤝 Contributing

Contributions are welcome!

If you'd like to improve the project:

1. Fork the repository
2. Create a new feature branch

```bash
git checkout -b feature/your-feature-name
```

3. Commit your changes

```bash
git commit -m "Add your feature"
```

4. Push to your branch

```bash
git push origin feature/your-feature-name
```

5. Open a Pull Request

---

## 📝 License

This project is open-source and available for educational and personal use.

---

## 🌟 Future Enhancements

- Support for multiple pets in a single image
- Breed confidence scores
- Pet age estimation
- Health insights and recommendations
- Saved breed history
- Mobile application support

---

### Made with ❤️ using React, Node.js, Express, and Anthropic Claude AI
