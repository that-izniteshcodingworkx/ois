interface adminBody{
    email:string;
    password:string;
}
interface sendLinkBody{
    email:string;
}
interface resetPasswordBody{
    newPassword:string;
    resetPasswordToken:string;

}
export type { adminBody,sendLinkBody,resetPasswordBody}