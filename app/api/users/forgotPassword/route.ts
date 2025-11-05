import {connect} from "@/dbConfig/dbConfig";
import { sendEmail } from "@/helper/mailer"
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel";

connect();

export async function POST(request : NextRequest){
    try {
        const reqBody = await request.json();
        const {email} = reqBody

        // check if user exists
        const user = await User.findOne({email});
        if(!user){
            return NextResponse.json({error: "User does not exists" }, {status: 400})
        }
        
        await sendEmail({email, emailType: "RESET", userId: user._id})

        return NextResponse.json({
            message: "Reset successfully",
            success: true,
        })


    } catch (error:any) {
        return NextResponse.json({error:error.message},{status:500})
    }
}