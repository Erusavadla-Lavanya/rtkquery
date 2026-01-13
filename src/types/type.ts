

export interface source{
    id: string | null;
    name: string;
}

export interface Article {

    author: string | null;
    title: string;
    description: string | null;
    url: string;
    urlToImage: string | null;
    content: string | null;

}
export interface NewsResponse{
    status: string;
    totoalREesults: number;
    articles: Article[];
}