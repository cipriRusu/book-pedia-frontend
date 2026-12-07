import type { IArticleBlock } from "../interfaces/ICommonInterfaces"
import TextBoxBlock from "./TextBoxBlock"

interface IValueBlocksParams {
    blocks: IArticleBlock[] | null
}

export const ValueBlocks = ({ blocks }: IValueBlocksParams) => {
    return blocks?.map((block: IArticleBlock) => {
        if (block._type === 'textbox') return <TextBoxBlock block={block} />
    })
}
