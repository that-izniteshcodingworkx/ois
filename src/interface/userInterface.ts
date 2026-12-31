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
  zipCode: number;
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

export type {signUpBody ,loginBody, sendOTPBody, verifyOTPBody}
