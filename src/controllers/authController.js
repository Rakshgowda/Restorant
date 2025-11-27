import {Customers} from "../database/memory.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';


//SIGNUP
export const signup = async (req,res,next) => {
    try {
        const {name, email, password} = req.body;
        const exist = customers.find((c) => c.email == email);

    }catch (error) {
        next(error);
    }
};
//extract body -> usearname,password
//check if it already exists
//hash the passwors,factor 10
//create customer and save


//LOGIN
export const login = async (req,res,next) => {
    try {
        const { email, password } = req.body;
        const customer = customers.find
    }
}
//extract bodu -> usearname,password
//find usear, if not error
//if found, comapre password
//send token to user