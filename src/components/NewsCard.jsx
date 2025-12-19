import React from 'react'

const NewsCard = ({details}) => {

  return (
    <div>
        

<div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img className=' w-full aspect-video object-content'
      src={details?.urlToImage}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title line-clamp-1">{details?.title}</h2>
    <p className='line-clamp-3'>{details.description}</p>
    <div className="card-actions justify-end">
      <button onClick={()=>window.open(details.url)} className="btn badge-outline">Read more</button>
    </div>
  </div>
</div>
    
    </div>
  )
}

export default NewsCard