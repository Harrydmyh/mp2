export interface Thumbnail {
    lqip: string;
    width: number;
    height: number;
    alt: string;
}

export interface Artwork {
    id: number;
    title: string;
    thumbnail: Thumbnail;
    date_display: string;
    artist_display: string;
}