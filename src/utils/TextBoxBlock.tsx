import type { IArticleBlock, IArticleValueBlock } from "../interfaces/ICommonInterfaces";

interface ITextBoxBlock {
    block: IArticleBlock
}

const TextBoxBlock = ({ block }: ITextBoxBlock) => {
    return block.values.map((span: IArticleValueBlock) => {
        return <span className={`${span.font_color === 'red' ? 'text-red-500' : 'default'}`}>{span.value}</span>
    })
}

export default TextBoxBlock;
