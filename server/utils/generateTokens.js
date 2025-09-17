 import jwt from 'jsonwebtoken';
  
 export const generateTokens= (user)=> {
  const accessToken = jwt.sign({ userId: user.id, userName: user.fullName, userRole:user.role }, process.env.ACCESS_SECRET, { expiresIn: '15m' });
  const refreshToken = jwt.sign({ userId: user.id, userName: user.fullName, userRole:user.role }, process.env.REFRESH_SECRET, { expiresIn: '7d' });

  return { accessToken, refreshToken };
  }