import './TagFilter.css'

import { useState } from 'react'
import filter from '../assets/filter.svg'

function TagFilter({ taguriDisponibile, taguriSelectate, setTaguriSelectate}) {
    const [arataFiltre, setArataFiltre] = useState(false)
    const [cautareTag, setCautareTag] = useState("")
    
    const taguriFiltrate = taguriDisponibile.filter((tag) => 
        tag.toLowerCase().includes(cautareTag.toLowerCase())
    )

    function handleToggleTag(tag) {
        if (taguriSelectate.includes(tag)) {
            setTaguriSelectate(taguriSelectate.filter((item) => item !== tag))
        } else {
            setTaguriSelectate([...taguriSelectate, tag])
        }
    }

    return(
        <div className='filtre-edit'>
            <button type='button' className='filters-button' onClick={() => setArataFiltre(!arataFiltre)}>
                <img src={filter}></img>
                Filters
            </button>

            {arataFiltre && (
                <div className='caseta-filtre'>
                    <p>FILTER BY TAGS</p>
                    <input type='text' placeholder='Cauta tag...' value={cautareTag} onChange={(e) => setCautareTag(e.target.value)}></input>

                    <div className='lista-taguri'>
                        {taguriFiltrate.map((tag) => (
                            <button key={tag} type='button' className={taguriSelectate.includes(tag) ? 'tag-optiune selectat' : 'tag-optiune'} onClick={() => handleToggleTag(tag)}>{tag}</button>
                        ))}
                    </div>

                    {taguriSelectate.length > 0 && (
                        <button type='button' className='clear-filters-btn' onClick={() => setTaguriSelectate([])}>Clear filters</button>
                    )}
                </div>

                
            )}
        </div>
    )
}

export default TagFilter
