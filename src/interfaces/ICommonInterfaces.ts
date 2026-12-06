export interface IFrontPage {
    topHeader: string;
    header: string;
    frontPageBody: string;
    cards: IFrontPageCard[];
}

export interface IFrontPageCard {
    primary_key: string;
    title: string;
    content: string;
    footer: string;
}

export interface IArticle {
    primary_key: string;
    title: string;
    description: string;
    resource_elements?: string;
    footer: string;
}

export interface IArticleBlock {
    _type: 'textbox' | 'image';
    values: IArticleValueBlock[];
}

export interface IArticleValueBlock {
    font_color: string;
    font_family: string;
    value: string;
}

export interface ITag {
    title: string;
}