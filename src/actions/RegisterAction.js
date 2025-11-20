"use server";
import Users from "@/models/TableModel.js";
import { RegisterFormSchema } from "@/lib/Rules";
import bcrypt from "bcrypt";

import { encryptString } from "@/lib/EncryptLib";
import { encodeBase64 } from "@/lib/Encode";

const RegisterAction = async (state, formData) => {
  const name = formData.get("name");
  const email = formData.get("email").toLowerCase();
  const password = formData.get("password");
  const confirmPassword = formData.get("confirmPassword");

  let errors;

  try {
    const validateFields = RegisterFormSchema.safeParse({
      name,
      email,
      password,
      confirmPassword,
    });

    if (!validateFields.success) {
      errors = validateFields.error.flatten().fieldErrors;
      throw new Error("Validasi Error !!!!");
    }

    const isEmailExists = await Users.findOne(
      {
        where: { email: formData.get("email") },
      },
      { attributes: ["id", "email", "name"] }
    );

    if (isEmailExists != null) {
      errors = {
        email: [
          "Pendaftaran User Baru Tidak Berhasil, Email Sudah Terdaftar !!!!",
        ],
      };
      throw new Error(
        "Pendaftaran User Baru Tidak Berhasil, Email Sudah Terdaftar !!!!"
      );
    }

    const salt = await bcrypt.genSalt();
    const hashPassword = await bcrypt.hash(password, salt);
    const payload = { email };

    const encrypted = encryptString(JSON.stringify(payload));
    const verifyToken = encodeBase64(encrypted);

    await Users.create({
      id: Date.now(),
      name,
      email,
      password: hashPassword.toString(),
      isVerified: 0,
      verifyToken,
      is_active: 0,
    });

    // await SendingEmail(email);

    return {
      token: verifyToken,
      success: true,
      message: "Registered Completed....",
    };
  } catch (error) {
    console.log(error.message);
    return {
      errors,
      name,
      email,
      password,
      confirmPassword,
      success: false,
      message: error.message,
    };
  }
};

export { RegisterAction };
