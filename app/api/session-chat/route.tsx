import { currentUser } from "@clerk/nextjs/server";
import {v4 as uuidv4} from "uuid";
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/config/db";
import { SessionChatTable } from "@/config/schema";
import { desc, eq } from "drizzle-orm";
 
export async function POST(req : NextRequest) {
    const {notes , selectedoctor} = await req.json();
    const user = await currentUser();

    try{
        const sessionId = uuidv4()
        console.log(2, selectedoctor);
        const result = await db.insert(SessionChatTable).values({
            // @ts-ignore
            sessionId,
            createdBy : user?.primaryEmailAddress?.emailAddress,
            notes:notes,
            selectedDoctor :selectedoctor,
            createdOn:(new Date()).toString(),
            // @ts-ignore
        }).returning({SessionChatTable})
        // console.log(result[0].SessionChatTable);
        return NextResponse.json(result[0].SessionChatTable)
    }
    catch(e){
        return NextResponse.json(e);
    }
}

export async function GET(req : NextRequest) {
    const {searchParams} = new URL(req.url)
    const sessionId = searchParams.get('sessionId')
    const user = await currentUser();

    if(sessionId === 'all'){
    // @ts-ignore
        const result = await db.select().from(SessionChatTable).where(eq(SessionChatTable.createdBy , user?.primaryEmailAddress?.emailAddress)).orderBy(desc(SessionChatTable.id));
        return NextResponse.json(result)
    }else{
    // @ts-ignore
        const result = await db.select().from(SessionChatTable).where(eq(SessionChatTable.sessionId , sessionId));
        return NextResponse.json(result[0])
    }
}