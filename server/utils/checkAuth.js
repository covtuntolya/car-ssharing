import jwt from 'jsonwebtoken'

export default (req, res, next)=> {
    const accessToken=(req.headers.authorization || '').split(' ')[1]
    if (!accessToken) {
        return res.status(403).json({message:'Нет токена'});
    }
        
    try {
        const decoded = jwt.verify(accessToken, process.env.ACCESS_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        console.error('Ошибка при верификации токена:', error.message);
        return res.status(403).json({ message: 'Токен просрочен или невалиден' });
    }
      
}
