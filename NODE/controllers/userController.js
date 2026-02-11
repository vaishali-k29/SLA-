const bcrypt = require("bcrypt");
const User = require("../models/User");

const UserRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });
    await newUser.save();
    res.status(201).json({ message: "Registration Success" });

  } catch (error) {
    res.status(500).json({ message: "Registration Failed", error });
  }
};

const UserLogin =  async () =>{
  const {email,password} = req.body
  try{
    const UserDetails = await User.findOne({email:email})
    if(!UserDetails){
        res.status(404).json({message:"no such user"})
    }else{
      const hashedPassword = UserDetails.password
      const isMatch = await bcrypt.compare(password,hashedPassword)
        res.status(500).json({message:"Sucessful  User "})
    }
  }

}

module.exports = UserRegister;
