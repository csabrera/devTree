import { Router } from "express"
import { createAccount } from "./handlers";

export const router = Router();

//Autenticaion y registro
router.post('/auth/register', createAccount);