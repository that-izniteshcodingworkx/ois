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

export type {signUpBody ,loginBody}
