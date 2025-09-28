import type {Emoji} from "../interfaces/Emoji";
import styled from "styled-components";

const EmojiHeaderDiv = styled.div`
    text-align: center;
`

const RefreshButton = styled.button`
    margin-top: 1%;
    padding: 12px 24px;
    font-size: clamp(16px, 2px + 1vw, 32px);
    font-weight: 600;
    color: #fff;
    background: darkorchid;
    border: none;
    border-radius: 8px;
    transition: all 0.3s ease;
`

const AllEmojiDiv = styled.div`
    min-height: 100vh;
    width: 90%;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 24px 0;
    background-color: wheat;
`

const SingleEmojiDiv = styled.div`
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10%;
    margin: 1.5% auto;
    padding: 2% 3%;
    border: 2px solid grey;
    border-radius: 12px; 
    width: 80%;
    line-height: 1.5;
    background-color: ivory;
`

export function GetEmoji(props: {data: Emoji[], onRefresh: () => void}) {
    return(
        <AllEmojiDiv>
            <EmojiHeaderDiv>
                <h1>Random Emojis</h1>
                <RefreshButton onClick={props.onRefresh}>Fetch New Emojis</RefreshButton>
            </EmojiHeaderDiv>
            {
            props.data.map((emoji: Emoji) =>
                <SingleEmojiDiv key={emoji.name}>
                    <div>
                        <h1 dangerouslySetInnerHTML={{ __html: emoji.htmlCode[0] }} />
                    </div>
                    <div>
                        <h3>Name: {emoji.name}</h3>
                        <h3>Categories: {emoji.category}</h3>
                    </div>
                </SingleEmojiDiv>)
            }
        </AllEmojiDiv>
    )
}