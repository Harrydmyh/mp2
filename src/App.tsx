import {useEffect, useState} from "react";
import type {Emoji} from "./interfaces/Emoji.ts";
import {GetEmoji} from "./components/GetEmoji.tsx";

export default function App() {
    const [data, setData] = useState<Emoji[]>([])
    const [refresh, setRefresh] = useState(false)

    useEffect(()=> {
        async function fetchData():Promise<void> {
            const emoji = await Promise.all(
                Array.from({length: 5},async () => {
                    const response = await fetch("https://emojihub.yurace.pro/api/random");
                    const emoji: Emoji = await response.json();
                    return emoji;
                } )
            )
            setData(emoji)
        }
        fetchData()
            .then(()=> console.log("Data fetched successfully"))
            .catch((e: Error)=> console.log("There was an error fetching data." + e))
    }, [refresh])

    return (
        <div>
            <GetEmoji data={data} onRefresh={() => setRefresh(prev => !prev)}/>
        </div>
    )
}