import './VlogCard.css'

import like from '../assets/like.svg'

function VlogCard({thumbnail, title, likes, views, tags}) {
    return(

        <div className='vlog-card'> 

            <img src={thumbnail} alt={title} className='vlog-thumbnail'></img>
            <div className='vlog-header'>
                <h3 className='vlog-title'>{title}</h3>
                <div className='vlog-likes'>
                    <img src={like}></img>
                    <span>{likes}</span>
                </div>
            </div>
            <p className='vlog-views'>{views} views</p>
            <div className='vlog-tags'>
                <span>Tags:</span>
                {tags.map((tag, index) => (
                    <span key={index} className='chenar-tag'>{tag}</span>
                ))}
            </div>

        </div>

    )
}

export default VlogCard
