"use client"
import axios from "axios"
import Link from "next/link"
import toast from "react-hot-toast"
import { useRouter } from "next/navigation"
import { useState } from "react"



export default function ProfilePage(){
    const router = useRouter()
    const [data, setData] = useState("nothing");
    const logout =  async () => {
        try{
            await axios.get('/api/users/logout')
            toast.success('Logout Successful')
            router.push("/login")
        }catch(error:any){
            console.log(error.message)
            toast.error(error.message)
        }
    }
    
    const getUserDetails = async () => {
        const res = await axios.get('/api/users/me')
        setData(res.data.data._id)
    }
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1>Profile</h1>
            <p>Profile page</p>
            <h2 className="p-1 rounded bg-green-500">
                {data === 'nothing' ? "Nothing " : <Link href={`/profile/${data}`}>{data}</Link>}
            </h2>
            <button 
            className="flex w-33 m-2 justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
            onClick={logout}>Logout</button>
            <button className="flex w-33 m-2 justify-center rounded-md bg-indigo-600 px-3 py-1.5 text-sm/6 font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:shadow-none dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-500"
            onClick={getUserDetails}>User Details</button>
        </div>
        
    )
}