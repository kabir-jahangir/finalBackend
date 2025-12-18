
const nodemailer = require("nodemailer");
const { otpVerificationTemplate } = require("./htmlTemps");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true, // true for 465, false for other ports
  auth: {
    user: "jahangirkabirmarinectg100@gmail.com",
    pass: "klff ebcx yzjg ouqs",
  },
});



const sendMail =  async (email,template) => {
               const info = await transporter.sendMail({
                  from: "email",
                  to: email,
                  subject: "OTP VERIFICATION",
                  text: "Hello world?", // plain‑text body
                  html:template, // HTML body
               });

               console.log("Message sent:", info.messageId);
               };

module.exports = sendMail