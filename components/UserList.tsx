"use client"

import { getUsers } from "@/lib/users";
import { Users } from "@/types/user";
import { FormEvent, useEffect, useState } from "react";
import UserCard from "./UserCard";

const UserList = () => {
    const [userList, setUserList] = useState<Users[]> ([]);
    const [loading, setLoading] = useState(true)
    const [search, setSearch] = useState("");
    const [query, setQuery] = useState("");

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        setQuery(search);
    }
    const matches = userList.filter((user)=> 
        user.name.toLowerCase().includes(query.toLowerCase().trim())
    )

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
    <div>
         <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
            <input 
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name"
            className="flex-1 rounded-sm border border-zinc-300 px-3 py-2" />
            <button
            type="submit"
            className="rounded-sm bg-zinc-900 px-4 py-2 text-white">
                Search
            </button>

        </form>
    {
        matches.length === 0 ? (
            <p>Nothing matched {query}</p>
        ) : (
    (<ul>
        {
            matches.map((user)=>(
                <UserCard key={user.name} name ={user.name} email = {user.email} company={user.company} />
            ))
        }
    </ul>)
    )
    }
    </div>
  )
}

export default UserList