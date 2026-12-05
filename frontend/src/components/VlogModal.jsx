import './VlogModal.css'

import like from '../assets/like.svg'
import play from '../assets/play.svg'

import { useState } from 'react'

function VlogModal({ vlog, onClose }) {
    const [aDatLike, setADatLike] = useState(false)
    const [nrLikes, setNrLikes] = useState(vlog.likes)

    function handleLikes() {
        if (aDatLike) {
            setADatLike(false)
            setNrLikes(nrLikes - 1)
        } else {
            setADatLike(true)
            setNrLikes(nrLikes + 1)
        }
    }
    return (
        <div className='vlog-overlay'>

            <div className='vlog-box'>

                <button type='button' className='vlog-close' onClick={onClose}>x</button>

                <div className='thumbnail-vlog'>
                    <img src={vlog.thumbnail}></img>
                    <img src={play}></img>
                </div>
                
                <div className='first-line-vlog'>
                    <h1>{vlog.title}</h1>
                    <button type='button' className={aDatLike ? "like-button liked" : "like-button"} onClick={handleLikes}>
                        <img src={like}></img>
                        <span>{nrLikes}</span>
                    </button>
                </div>

                <div className='second-line-vlog'>
                    <span>{vlog.views} views</span>
                    <span>{vlog.postedAt}</span>
                    <span>Tags:</span>
                    {vlog.tags.map((tag) => (
                        <span key={tag} className='vlog-tag'>{tag}</span>
                    ))}
                </div>

                <p className='vlog-description'>{vlog.description}</p>
                
                <div className='vlog-comments'>
                    <p>0 Comments</p>
                    <input type='text' placeholder='Leave a comment...'></input>
                </div>

            </div>

        </div>
    )
}

export default VlogModal
