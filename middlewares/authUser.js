// import jwt from 'jsonwebtoken';

// const authUser = async (req, res, next)=>{
//     const {token} = req.cookies;

//     if(!token){
//         return res.json({ success: false, message: 'Not Authorized' });
//     }

//     try{
//         const tokenDecode =jwt.verify(token, process.env.JWT_SECRET)
//         if(tokenDecode.id){
//             req.body.userId = tokenDecode.id;
//         }else{
//             return res.json({ success: false, message: 'Not Authorized' });
//         }
//         next();
//         res.json({ success: false, message: error.message });
//     } catch (error) {

//     }
// }

// export default authUser;

import jwt from 'jsonwebtoken';

const authUser = async (req, res, next) => {
    const { token } = req.cookies;

    if (!token) {
        return res.status(401).json({ success: false, message: 'Not Authorized: No token' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    } catch (error) {
        return res.status(401).json({ success: false, message: 'Invalid token' });
    }
};

export default authUser;
