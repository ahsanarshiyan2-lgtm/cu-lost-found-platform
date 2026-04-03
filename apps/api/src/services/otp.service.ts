import { OTPTokenModel, hashOtp } from "../models/OTPToken";

const generateOtp = () => `${Math.floor(100000 + Math.random() * 900000)}`;

export const requestOtp = async (phone: string) => {
  const code = generateOtp();
  await OTPTokenModel.create({
    phone,
    codeHash: hashOtp(code),
    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
  });

  if (process.env.NODE_ENV !== "production") {
    console.log(`[DEV OTP] ${phone}: ${code}`);
  }

  return { maskedPhone: `${phone.slice(0, 2)}******${phone.slice(-2)}` };
};

export const verifyOtp = async (phone: string, code: string) => {
  const token = await OTPTokenModel.findOne({
    phone,
    verified: false
  }).sort({ createdAt: -1 });

  if (!token) {
    return false;
  }

  token.attempts += 1;

  if (token.expiresAt.getTime() < Date.now()) {
    await token.save();
    return false;
  }

  const isValid = token.codeHash === hashOtp(code);
  token.verified = isValid;
  await token.save();

  return isValid;
};
