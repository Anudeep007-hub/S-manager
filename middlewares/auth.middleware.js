import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/env.js';
import User from '../models/user.model.js';

const authorize = async (req, res, next) => {   
  try {
    let token;

    // 1️Try reading token from Bearer header
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    // 2️ Otherwise, try reading token from cookies (for httpOnly cookie)
    else if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }

    // 3️No token found
    if (!token) {
      return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    // 4️Verify token
    const decoded = jwt.verify(token, JWT_SECRET);

    // 5️Fetch user
    const user = await User.findById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: 'Unauthorized: Invalid user' });
    }

    // 6️Attach to request and continue
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Unauthorized', error: error.message });
  }
};

export default authorize;
