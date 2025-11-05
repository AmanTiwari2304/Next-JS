import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs"

export async function POST(request:NextRequest) {
    try {
        await connect();
        const reqBody = await request.json()
        const {email, password, confirmPassword} = reqBody
        console.log(reqBody)

        if(password != confirmPassword){
            return NextResponse.json({error:"Password miss match"},{status:400})

        }

        // hashed password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt)

        // update password
        const user = await User.findOneAndUpdate({email})
        user.password = hashedPassword 

        const savedUser = await user.save();
        console.log(savedUser)

        return NextResponse.json({
            message: "New Password updated successfully",
            success: true,
            savedUser
        })

    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}