import { NextFunction, Request, Response } from "express";
import axios from "axios";
import CatchAsync from "../utils/CatchAsync";
import { LoginDto, SignUpDto, UserStatusEnum } from "./Dto/auth.dto";
// import { Prisma } from "@prisma/client";
import { sign } from "jsonwebtoken";
import { errorHandler, responseHandler } from "../utils/ResHelper";

// import { prisma } from "..";
import { passwordCrypt } from "../utils/CommonUtils";
import { pbkdf2Sync } from "crypto";
import fs from "fs";
const secret = process.env.JWT_SECRET || "test secret";

const signup = CatchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    /* const { phoneNumber, userName, email, password }: SignUpDto = req.body;

    console.log(req.body);
    const { hash, salt } = passwordCrypt(password);

    const userExist = await prisma.user.findFirst({
      where: {
        email: email,
      },
    });

    if (userExist) {
      return errorHandler(res, "This email is already registered!", false, 409);
    }

    const signUpPayload: Prisma.userUncheckedCreateInput = {
      phoneNumber,
      email,
      status: UserStatusEnum.PENDING,
      role: "user",
      userName,
      hash,
      salt,
    };

    const userData = await prisma.user.create({
      data: {
        ...signUpPayload,
      },
    });

    return responseHandler(res, "signed up successfully", true, 201, userData); */
  },
);
const login = CatchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    /* const { email, password }: LoginDto = req.body;
    const emailRegex = /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$/;

    if (!emailRegex.test(email)) {
      return errorHandler(res, "Not a valid email address", false, 400);
    }

    const user = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });

    if (user?.status === UserStatusEnum.BLOCKED) {
      return errorHandler(
        res,
        "Your account is blocked, please contact support!",
        false,
        403
      );
    }

    if (user) {
      const generatedHash = pbkdf2Sync(
        password,
        user?.salt,
        1000,
        64,
        "sha512"
      ).toString("hex");
      if (generatedHash === user.hash) {
        const token = sign(
          {
            sub: JSON.stringify({
              id: user.id,
            }),
          },
          secret,
          {
            expiresIn: "7d",
          }
        );
        const responsePayload = {
          id: user.id,
          email: user.email,
          phoneNumber: user.phoneNumber,
          userName: user.userName,
          role: user.role,
          token,
        };

        return responseHandler(
          res,
          "logged in successfully",
          true,
          200,
          responsePayload
        );
      } else {
        return errorHandler(res, "Password Incorrect", false, 404);
      }
    } else {
      return errorHandler(res, "User not found", false, 404);
    } */
  },
);

const generateDocument = CatchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    console.log("req.path", req.path);

    const payload = {
      promptDescription: "what is api?",
      numberOfPages: 1,
      selectedCountry: "IN",
      selectedState: "Maharashtra",
    };

    try {
      const response = await axios.post(
        "https://marketapi.lawblocks.io/api/v1/ai/generate-document",
        payload,
        {
          headers: {
            "x-api-key":
              "0b79c3bf95817316b30091f1824e988e3cd05a2ee1be7e049d2367482bcbf8f7",
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Created:", response.data);
      return responseHandler(res, "Response successfully", true, 201, response);
    } catch (error: any) {
      console.log("Status:", error.response?.status);
      console.log("Error Data:", error.response?.data);
    }
  },
);

const uploadDocument = CatchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    console.log("req.path", req.path);

    const pdfBuffer = fs.readFileSync("uploads/Git-Cheatsheet.pdf");
    const base64Pdf = pdfBuffer.toString("base64");

    const payload = {
      fileName: "Git-Cheatsheet.pdf",
      pdfData: base64Pdf,
      recipients: [
        {
          email: "test@example.com",
          recipientName: "John Doe",
          status: true,
        },
      ],
      emailSubject: "Please sign this document",
      emailMessage: "Kindly review and sign.",
    };

    try {
      const response = await axios.post(
        "https://marketapi.lawblocks.io/api/v1/docsign/upload-doc",
        payload,
        {
          headers: {
            "x-api-key":
              "0b79c3bf95817316b30091f1824e988e3cd05a2ee1be7e049d2367482bcbf8f7",
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Upload Created:", response.data);
      return responseHandler(res, "Response successfully", true, 201, response);
    } catch (error: any) {
      console.log("Status:", error.response?.status);
      console.log("Error Data:", error.response?.data);
    }
  },
);

const initSignSession = CatchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    console.log("req.path", req.path);

    const payload = {
      documentId: "69f9c2259262ca26f0838ea2",
      email: "test@example.com",
      theme: "dark",
    };

    try {
      const response = await axios.post(
        "https://marketapi.lawblocks.io/api/v1/docsign/session/init",
        payload,
        {
          headers: {
            "x-api-key":
              "0b79c3bf95817316b30091f1824e988e3cd05a2ee1be7e049d2367482bcbf8f7",
            "Content-Type": "application/json",
          },
        },
      );

      console.log("Upload Created:", response.data);
      return responseHandler(
        res,
        "Response successfully",
        true,
        201,
        response.data,
      );
    } catch (error: any) {
      console.log("Status:", error.response?.status);
      console.log("Error Data:", error.response?.data);
    }
  },
);

export { signup, login, generateDocument, uploadDocument, initSignSession };
