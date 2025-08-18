import { db } from "@/config/db";
import { usersTable } from "@/config/schema";
import { currentUser } from "@clerk/nextjs/server";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(params:NextRequest) {
    const user  = await currentUser();

    try {
        // check if user exist

        //@ts-ignore
        const users = await db.select().from(usersTable).where(eq(usersTable.email, user?.primaryEmailAddress?.emailAddress));
        if(users?.length == 0){
            const res = await db.insert(usersTable).values({
                //@ts-ignore

                name:user?.fullName,
                email:user?.primaryEmailAddress?.emailAddress,
                credits:10
                //@ts-ignore

            }).returning({usersTable})

            return NextResponse.json(res[0]?.usersTable)
        }

        return NextResponse.json(users[0])
        
    } catch (error) {
        return NextResponse.json(error)
    }
}