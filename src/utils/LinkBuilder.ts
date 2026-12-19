export const FRONTPAGE_API_CALL = async () => {
    const req = await fetch(`${import.meta.env.VITE_API_ADDRESS}/frontpage`);
    const data = await req.json()
    return data;
}

export const LISTING_API_CALL = async (searchParams: any) => {
    const req = await fetch(`${import.meta.env.VITE_API_ADDRESS}/listing?${searchParams}`);
    const data = await req.json();
    return data;
}

export const ARTICLE_API_CALL = async (articleId: string) => {
    const req = await fetch(`${import.meta.env.VITE_API_ADDRESS}/article/${articleId}`);
    const data = await req.json();
    return data;
}

export const TAGS_API_CALL = async () => {
    const req = await fetch(`${import.meta.env.VITE_API_ADDRESS}/tags`);
    const data = await req.json();
    return data;
}