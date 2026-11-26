import { useEffect, useState } from "react";
import type { IArticle, ITag } from "../interfaces/ICommonInterfaces";
import { useNavigate, useSearchParams } from "react-router";
import { LISTING_API_CALL, TAGS_API_CALL } from "../utils/LinkBuilder";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "../../components/ui/card";
import Filter from "./Filter";

const Listing = () => {
    let [articles, setArticles] = useState<IArticle[]>([]);
    let [tags, setTags] = useState<ITag[]>([]);
    let navigate = useNavigate();

    const [searchParams, setSearchParams] = useSearchParams('');

    useEffect(() => {
        const fetchTags = async () => {
            const data = await TAGS_API_CALL();
            setTags(data);
        }

        fetchTags();
        return () => {
            setTags([]);
        }
    }, [])

    useEffect(() => {
        const fetchListings = async () => {
            const data = await LISTING_API_CALL(searchParams);
            setArticles(data);
        }

        fetchListings();
        return () => {
            setArticles([]);
        }
    }, [searchParams])

    return <div className="mx-auto max-w-6xl px-4 py-5">
        <Filter tags={tags} setSearchParams={setSearchParams} />
        {articles?.map((article: IArticle, index: number) => {
            return <Card key={index} className="flex mb-16 cursor-pointer" onClick={() => {
                navigate(`../article/${article.primary_key}`, { relative: "path" })
            }}>
                <CardHeader>
                    <CardTitle><h1>{article.title}</h1></CardTitle>
                    <CardDescription>{article.description}</CardDescription>
                </CardHeader>
                <CardFooter>{article.footer}</CardFooter>
            </Card>
        })}</div>
}

export default Listing;