{
  "name": "ch11-form-generator",
  "version": "1.0.0",
  "description": "Chapter 11 bankruptcy auto-form generator — uploads any financial doc, AI extracts data, generates all 206/207/MOR forms",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "npx nodemon server.js"
  },
  "dependencies": {
    "@anthropic-ai/sdk": "^0.24.0",
    "express": "^4.18.2",
    "multer": "^1.4.5-lts.1",
    "xlsx": "^0.18.5",
    "pdf-parse": "^1.1.1",
    "mammoth": "^1.6.0",
    "csv-parse": "^5.5.0"
  }
}
