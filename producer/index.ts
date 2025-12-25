import { createClient } from "redis";


async function main() {
    const client = await createClient()
        .on("error", (err) => console.log("Redis Client Error", err))
        .connect()

    const response = await client.xAdd("Betteruptime:websites", "*",
        {
            id: "1234",
            ur: "chetankumar.me"
        }
    )

    console.log(response);

    client.destroy()
    
}

main()
