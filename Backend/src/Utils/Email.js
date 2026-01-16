import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.mail,
    pass: process.env.password,
  },
});

export const SendResetPasswordEmail = async (email, code) => {
 try {
     const mailOptions = {
       from: process.env.mail,
       to: email,
       subject: "Password Reset Code - Note App",
       html: `
         <div style="max-width: 600px; margin: auto; font-family: Arial, sans-serif; background-color: #f9fafb; padding: 30px; border-radius: 10px; box-shadow: 0 10px 25px rgba(0,0,0,0.08);">
           
           <h2 style="text-align: center; color: #2c3e50;">
             🔐 Password Reset Request
           </h2>
   
           <p style="font-size: 16px; color: #34495e; margin-top: 20px;">
             You requested to reset your password for your <strong>Note App</strong> account.
           </p>
   
           <p style="font-size: 16px; color: #34495e;">
             Please use the verification code below to reset your password:
           </p>
   
           <div style="text-align: center; margin: 30px 0;">
             <span style="display: inline-block; font-size: 28px; letter-spacing: 5px; font-weight: bold; color: #ffffff; background-color: #4f46e5; padding: 15px 30px; border-radius: 8px;">
               ${code}
             </span>
           </div>
   
           <p style="font-size: 14px; color: #7f8c8d;">
             This code is valid for a limited time. If you did not request a password reset, please ignore this email.
           </p>
   
           <hr style="margin: 30px 0; border: none; border-top: 1px solid #e5e7eb;" />
   
           <p style="font-size: 14px; color: #7f8c8d;">
             Regards,<br />
             <strong style="color: #4f46e5;">Note App Team</strong>
           </p>
         </div>
       `
     };
   
    const result = await transporter.sendMail(mailOptions);

    if (result.response === "250 OK") {
        return true;
    }
    else {
        console.error("Email sending failed:", result.rejected);
        return false;
    }
 } catch (error) {
    console.error("Email sending failed:", error.message);
    return false;
 }
};


 

