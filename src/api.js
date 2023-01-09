import axios from "axios";

const newsApi = axios.create({
  baseURL: 'https://ncnews.vercel.app/api'
});

export const fetchArticles = () => {
  return newsApi.get('/articles').then(res => res.data);
};