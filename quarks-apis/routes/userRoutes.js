import express from 'express'
import { registerUser, getUser } from '../controllers/userController.js';
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

const useRouter = express.Router();

// Defining users routes for defined controllers
useRouter.post('/register',registerUser);
useRouter.get('/:id',getUser);

export {useRouter};