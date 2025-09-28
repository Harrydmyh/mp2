import type {Emoji} from "../interfaces/Emoji.ts";

export function ArtList(props: {data: Emoji[]}) {
    return(
        props.data.map((artwork: Emoji) =>
            <div key={artwork.id}>
                <h1>{artwork.title}</h1>
                <p>&#129303;</p>
                <p>{artwork.date_display}</p>
                <p>{artwork.artist_display}</p>
            </div>
        )
    )
}