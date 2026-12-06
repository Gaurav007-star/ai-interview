import { Request } from "express";
import { UserDocument } from "../modules/user/user.types";

export interface AuthRequest extends Request {
  user: UserDocument;
  file?: Express.Multer.File;
  files?: Express.Multer.File[] | { [fieldname: string]: Express.Multer.File[] };
}