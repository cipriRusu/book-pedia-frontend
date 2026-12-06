import type { IArticleBlock, IArticleValueBlock } from "../interfaces/ICommonInterfaces"

interface IValueBlocksParams {
    blocks: IArticleBlock[] | null
}

export const ValueBlocks = ({ blocks }: IValueBlocksParams) => {
    //TODO: Create mapping/record and abstraction for multiple values
    return blocks?.map((block: IArticleBlock) => {
        if (block._type === 'textbox') {
            return block.values.map((span: IArticleValueBlock) => {
                return <span className={`${span.font_color === 'red' ? 'text-red-500' : 'default'}`}>{span.value}</span>
            })
        }
    })
}
