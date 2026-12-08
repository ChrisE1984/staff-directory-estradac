"use client"

import { getUsers } from "@/lib/users";
import { Users } from "@/types/user";
import { useEffect, useState } from "react";
import Image from "next/image";

const UserList = () => {
    const [userList, setUserList] = useState<Users[]> ([]);
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const loadUsers = async () =>{
            const data = await getUsers();
            setUserList(data);
            setLoading(false);
        }

        loadUsers();
    },[])

    if (loading){
        return <p className="text-zinc-500">Loading the list...</p>;
    }
    if(userList.length === 0){
        return <p className="text-zinc-500"> No Users Came Back</p>
    }




  return (
    <ul>
        {
            userList.map((user)=>(
                <li key={user.name} className="flex items-center gap-3 rounded-sm border-2 border-zinc-400 bg-white px-4 py-3 m-1">
                        <Image
                        src = "/blobmon.png"
                        alt = "The best Digimon ever."
                        width = {96}
                        height = {96}
                        className="h-10 w-10 rounded-sm"
                    />
                    <span className="font-medium text-zinc-900">{user.name}</span>
                    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{user.email}</span>
                    <span className="ml-auto rounded-sm bg-zinc-100 px-2 py-1 text-sm text-zinc-600">{user.company.name}</span>
                </li>
            ))
        }
    </ul>
  )
}

export default UserList