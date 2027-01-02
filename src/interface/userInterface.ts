interface signUpBody{
  _id?: string; 
  firstName: string;
  lastName: string;
  gender: "male" | "female" | "transgender";
  email: string;
  password: string;
  stateId: string;   
  cityId: string;
  congregation: string;
  zipCode: string;
  token?: string;       
  profilePhoto?: string; 
  createdAt?: Date;
  updatedAt?: Date;
}

interface loginBody{
    email:string;
    password:string;
}

interface sendOTPBody {
  email: string;
}

interface verifyOTPBody {
  verifyToken: string;
  otp: string;
}

interface updateUserBody {
  firstName?: string;
  lastName?: string;
  gender?: signUpBody["gender"];
  email?: string;
  stateId?: string;
  cityId?: string;
  congregation?: string;
  zipCode: string;
  profilePhoto?: string;
}

export type {
  signUpBody,
  loginBody,
  sendOTPBody,
  verifyOTPBody,
  updateUserBody
};
