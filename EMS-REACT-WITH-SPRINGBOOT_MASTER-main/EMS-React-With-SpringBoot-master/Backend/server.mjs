import express from 'express';
import bodyParser from 'body-parser';
import bcrypt from 'bcryptjs';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const USERS_FILE = path.join(__dirname, 'users.json');

// Helper to read users from JSON file
function readUsers() {
  if (!fs.existsSync(USERS_FILE)) {
    return [];
  }
  try {
    const data = fs.readFileSync(USERS_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (error) {
    console.error('Error reading users file, returning empty array:', error);
    return [];
  }
}

// Helper to write users to JSON file
function writeUsers(users) {
  try {
    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing users file:', error);
  }
}

const app = express();
app.use(bodyParser.json());
app.use(cors());

// User registration endpoint
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  try {
    const users = readUsers();
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = Date.now().toString();
    const newUser = { id: userId, email, password: hashedPassword };
    
    users.push(newUser);
    writeUsers(users);

    console.log(`Registered user: ${email}`);
    res.status(201).json({ userId });
  } catch (error) {
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Error registering user' });
  }
});

// User login endpoint
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const users = readUsers();
    const user = users.find(u => u.email === email);
    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);
      if (isMatch) {
        console.log(`Successful login for: ${email}`);
        res.status(200).json({ message: 'Login successful' });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    } else {
      res.status(401).json({ error: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Error logging in user:', error);
    res.status(500).json({ error: 'Error logging in user' });
  }
});

// Reset password endpoint
app.post('/reset-password', async (req, res) => {
  const { email, newPassword } = req.body;
  try {
    const users = readUsers();
    const userIndex = users.findIndex(u => u.email === email);
    if (userIndex !== -1) {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      users[userIndex].password = hashedPassword;
      writeUsers(users);
      console.log(`Password reset for user: ${email}`);
      res.status(200).json({ message: 'Password reset successful' });
    } else {
      res.status(404).json({ error: 'Email not found' });
    }
  } catch (error) {
    console.error('Error resetting password:', error);
    res.status(500).json({ error: 'Error resetting password' });
  }
});

app.listen(5001, () => {
  console.log('Server is running on port 5001');
});
