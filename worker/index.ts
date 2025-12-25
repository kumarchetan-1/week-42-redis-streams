import { createClient } from "redis";


async function main() {
const client = await createClient()
        .on("error", (error)=> console.log("Redis Client Error", error))
        .connect()

const res = await client.xReadGroup(
        "india", 
        'india-1', {
            key: "Betteruptime:websites",
            id: ">"
        }, {
            COUNT: 2
        }
        )

    // @ts-ignore
    console.log(res[0].messages);
    
    client.destroy()
}

main()