import React from 'react'
import { Article } from '@/types'
import Link from 'next/link'
import Image from 'next/image'

type ArticleCardProps = {
    article: Article
}

const ArticleCard = ( {article}: ArticleCardProps ) => {
  return (
    <article className='shadow my-4 flex-col' key={article.id}>
    <Link href={`articles/${article.id}`} className='hover:opacity-75'>
    <Image 
     src="https://images.unsplash.com/photo-1523476843875-43c2cb89aa85?ixlib=rb-0.3.5&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=1080&fit=max&s=ebbc04144bf8882ca12eba50d95f1150" 
     alt="" 
     width={1280}
     height={300}
     />
    </Link>
    <div className='bg-white flex flex-col justify-start p-6'>
        <Link 
         href="#" 
         className='text-blue-700 pb-4 font-bold'
         >
         Technology
        </Link>
        <Link 
         href={`articles/${article.id}`}
         className='text-slate-900 text-3xl font-bold hover:text-gray-700'
         >
         {article.title}
         </Link>
        <p className='text-sm pb-3 text-slate-900'>published on {article.createdAt}</p>
        <Link href={`articles/${article.id}`} className='text-slate-900 pb-6'>
          {article.content.length > 70 ? article.content.substring(0, 70) + '...' : article.content}
        </Link>
        <Link href={`articles/${article.id}`} className='text-pink-800 hover:text-black'>
         続きを読む
        </Link>
    </div>
</article>
  )
}

export default ArticleCard