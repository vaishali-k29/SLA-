const User = require('../models/User')
const bycrypt = require('bcrypt')
const jwt  = require('jsonwebtoken')
const router = require('../routes/authRouter')
const jwtMiddleware = require('../middleware/jwtMiddleware')

const UserRegister = async (req, res,next)=>{
     
    const {name,email,password} = req.body
    
    try{
          const userDetails = await User.findOne({email:email})
  if(userDetails){
   res.status(404).json({
            message: 'user already exist'
        })
  }else{

      // req.body--> data
      //  password---> password hash
      // db store  using queries ( hashed)
      //  res message :  registation sucess
      
    const hashedPassword = await bycrypt.hash(password, 10);  
    console.log(hashedPassword)
    const createdUser = await  User.insertOne(
       {name:name,email, password : hashedPassword})
    
           if(!createdUser){
      res.status(404).json({
          message: 'Registration failed'
      })
    }
        res.status(200).json({
          message: 'Registration sucessfull'
      })
  }
        
    }catch(err){
        console.log(err)
      next(err)
    }

}
const  UserLogin = async (req,res,next)=>{
  const   {email, password} = req.body
    try{
      // console.log('haii')
  const userDetails = await User.findOne({email:email})
  if(!userDetails){
   res.status(404).json({
            message: 'no such user'
        })
  }else{
        
    const hashedPassword = userDetails.password
 const isMatch = await bycrypt.compare(password, hashedPassword)
if(!isMatch){
   res.status(404).json({
            message: 'credential error'
        })
}

else{
    
// jwt

    const token = await jwt.sign({email},process.env.JWT_SECRET_KEY, { expiresIn: '1h' });


      res.status(200).json({
            message: 'login sucessfully',
            token 
        })
}
  }
    }catch(err){
next(err)
    }

}

module.exports ={
UserRegister,
UserLogin

}





