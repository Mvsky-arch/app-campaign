import Cryptr from "cryptr";

const SECRET_KEY = process.env.REACT_APP_SECRET_KEY
  ? process.env.REACT_APP_SECRET_KEY
  : "re_7An2JNi1_4z3PtkT2pxkxcEo1esgCfgnkre_7An2JNi1_4z3PtkT2pxkxcEo1esgCfgnkre_7An2JNi1_4z3PtkT2pxkxcEo1esgCfgnk";

const cryptr = new Cryptr(SECRET_KEY);

export const encryptString = (plainText) => {
  return cryptr.encrypt(plainText);
};

export const decryptString = (cipherText) => {
  return cryptr.decrypt(cipherText);
};

export const IsValidToken = (TokenTimeStamp) => {
  const now = Date.now();
  if (TokenTimeStamp > now) {
    return true;
  } else {
    return false;
  }
};
