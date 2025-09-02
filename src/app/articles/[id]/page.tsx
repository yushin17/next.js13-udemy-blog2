import React from 'react';
import Image from 'next/image';
import { getDetailArticle } from '@/blogAPI'; // Adjust the import path as necessary
import DeleteButton from '@/app/components/DeleteButton'; // Adjust the import path as necessary

const Article = async ({ params }: { params: { id: string } }) => {

  const detailArticle = (await getDetailArticle(params.id)); // Assuming the first article is needed

  const handleDeletes = async () => {};

  return (
    <div className="max-w-3xl mx-auto p-5 space-y-5">
      <Image
        src="https://images.unsplash.com/photo-1523476843875-43c2cb89aa85?ixlib=rb-0.3.5&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&s=ebbc04144bf8882ca12eba50d95f1150"
        alt="Article Image"
        width={1280}
        height={300}
        className="rounded-lg shadow-md"
      />
      <div className="text-center">
        <h1 className="text-2xl font-bold">
            {detailArticle.title}
        </h1>
        <p className="text-gray-600">
            {detailArticle.content}
        </p>
      </div>
      <div className='text-right mt-3'>
        <DeleteButton id={detailArticle.id} />
      </div>
    </div>
  );
};

export default Article;