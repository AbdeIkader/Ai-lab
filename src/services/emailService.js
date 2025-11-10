import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const { SENDER_EMAIL, SENDER_PASS } = process.env;

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: { user: SENDER_EMAIL, pass: SENDER_PASS },
});

export const sendEmail = async (to, subject, text) => {
  await transporter.sendMail({ from: SENDER_EMAIL, to, subject, text });
};
