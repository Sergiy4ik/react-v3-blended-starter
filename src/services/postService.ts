import axios from "axios";
import { Post } from "../types/post";

axios.defaults.baseURL = "https://jsonplaceholder.typicode.com";

 

export const fetchPosts = async (searchText: string, page: number): Promise<{ posts: Post[], totalPages: number }> => {
    const response = await axios.get<Post[]>("/posts", {
        params: {
            ...(searchText !== "" && { q: searchText}),
            _page: page,
            _limit: 8,
         }
    })

    const totalCount = Number(response.headers['x-total-count']) || 0;
    const totalPages = totalCount ? Math.ceil(totalCount / 8) : 0;

    return {
        posts: response.data,
        totalPages,
    }
};

export const createPost = async (newPost: {title: string, body: string}) => {
    const res = await axios.post<Post>("/posts", newPost);
    return res.data;
};

interface EditPostData {
    id: number;
    title: string;
    body: string;
}

export const editPost = async (newDataPost: EditPostData) => {
    const res = await axios.put<Post>(`/posts/${newDataPost.id}`, newDataPost);
    return res.data;
};

export const deletePost = async (postId: number) => {
    const res = await axios.delete<Post>(`/posts/${postId}`);
    return res.data;
};
