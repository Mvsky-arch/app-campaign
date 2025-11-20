"use server";
import bcrypt from "bcrypt";
import Users from "@/models/TableModel.js";
import { LoginFormSchema } from "@/lib/Rules";
import { createSession } from "@/lib/Session";

const LoginAction = async (state, formData) => {
  const email = formData.get("email").toLowerCase();
  const password = formData.get("password");

  let errors;

  try {
    const validateFields = LoginFormSchema.safeParse({
      email,
      password,
    });

    if (!validateFields.success) {
      errors = validateFields.error.flatten().fieldErrors;
      throw new Error("Validation Error !!!!");
    }

    const user = await Users.findOne({ where: { email }, raw: true });

    if (!user) {
      errors = {
        email: ["Email Yang Di Input Tidak Terdaftar"],
      };
      throw new Error("Email Yang Di Input Tidak Terdaftar !!!");
    }

    if (!user.isVerified) {
      errors = {
        email: ["Email Yang Di Input Belum Terverifikasi !!!"],
      };
      throw new Error("Email Yang Di Input Belum Terverifikasi !!!");
    }

    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      errors = {
        password: ["Password Tidak Sesuai !!!"],
      };
      throw new Error("Password Tidak Sesuai !!!");
    }

    await createSession(user.id, user.name, user.email);

    return {
      email,
      password,
      message: "Berhasil Login,,,,,",
      success: true,
    };
  } catch (error) {
    console.log(error);
    return {
      email,
      password,
      errors,
      success: false,
      message: error.message,
    };
  }
};

export { LoginAction };
