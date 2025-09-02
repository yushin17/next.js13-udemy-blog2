import { notFound } from 'next/navigation';
import { Article } from './types';

export const getAllArticles = async (): Promise<Article[]> => {
  try {
    const res = await fetch('http://localhost:3003/posts', { cache: 'no-store' }); // SSR

    if (!res.ok) {
      console.error('getAllArticles: fetch failed with status', res.status);
      return [];
    }

    // サーバーから記事データを取りにいく命令
    // awaitを使うことで、データが返ってくるまで次の処理を待つ
    // `{ cache: 'no-store' }` は「キャッシュ（前に取ったデータ）を使わず、毎回新しく取りに行く」という意味
    // res.ok は「サーバーからちゃんとデータが返ってきたか？」をチェックする（うまくいったときはtrue,失敗したときはfalse）
    // もしサーバーが 200 以外のステータスコードを返した場合は、空配列を返す

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

    const data = await res.json();

    // json-server は配列を返すが、もし { posts: [...] } の形式のときにも対応
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.posts)) return data.posts;

    return [];
  } catch (err) {
    console.error('getAllArticles error', err);
    return []; // フェールセーフで空配列を返す
  }
};

export const getDetailArticle = async (id: string): Promise<Article> => {
  const res = await fetch(`http://localhost:3003/posts/${id}`, {
    next: { revalidate: 60 }
  }); // SSR

  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("エラーが発生しました。");
  }

  await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

  const article = await res.json();
  return article;
};

export const createArticle = async (
    id: string, 
    title:string, 
    content:string
): Promise<Article> => {

    const currentDateTime = new Date().toISOString();

    const res = await fetch(`http://localhost:3003/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      id,
      title,
      content,
      createdAt: currentDateTime // 現在の日時をISO形式で保存
    }),
    }); 

  
    if (!res.ok) {
      throw new Error("エラーが発生しました。");
    }
  
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
  
    const newArticle = await res.json();
    return newArticle;
  };

  export const deleteArticle = async (id: string): Promise<Article> => {

    const res = await fetch(`http://localhost:3003/posts/${id}`, {
    method: 'DELETE',
    }); 

  
    if (!res.ok) {
      throw new Error("エラーが発生しました。");
    }
  
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay
  
    const deleteArticle = await res.json();
    return deleteArticle;
  };