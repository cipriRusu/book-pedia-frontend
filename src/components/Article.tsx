import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type { IArticle, IArticleBlock } from "../interfaces/ICommonInterfaces";
import { ARTICLE_API_CALL } from "../utils/LinkBuilder";
import { ValueBlocks } from "../utils/ValueBlocks";

const Article = () => {
    const { id } = useParams();
    const [article, setArticle] = useState<IArticle | null>(null);
    const [blocks, setBlocks] = useState<Array<IArticleBlock> | null>(null);

    useEffect(() => {
        const fetchArticle = async () => {
            const data = await ARTICLE_API_CALL(id || '');
            setArticle(data);
            setBlocks(JSON.parse(data.resource_elements))
        }
        fetchArticle();
        return () => {
            setArticle(null);
        }
    }, [id]);

    return <div className="mx-auto max-w-6xl px-4 py-5">
        <h1 className="text-2xl font-semibold">{article?.title}</h1>
        <div>{article?.description}</div>
        <ValueBlocks blocks={blocks} />
    </div>
}

export default Article;