import './Vlogs.css'

import VlogCard from '../components/VlogCard'
import thumb1 from '../assets/thumb1.png'
import thumb2 from '../assets/thumb2.png'
import thumb3 from '../assets/thumb3.png'
import Navbar from '../components/Navbar'
import search from '../assets/search.svg'
import filter from '../assets/filter.svg'

function Vlogs({ esteLogat }) {
    const vloguri = [
        {
            id: 1,
            thumbnail: thumb1,
            title: "ASSESMENT CENTER VLOG IT #1",
            likes: 100,
            views: 200,
            tags: ["IT", "SEDINTA"]
        },
        {
            id: 2,
            thumbnail: thumb2,
            title: "Cel mai smecher mentor",
            likes: 30,
            views: 200,
            tags: ["AURA"]
        },
        {
            id: 3,
            thumbnail: thumb1,
            title: "HACKATHON LSAC VLOG IT #3",
            likes: 85,
            views: 450,
            tags: ["IT", "HACKATHON", "CODE"]
        },
        {
            id: 4,
            thumbnail: thumb1,
            title: "TEAMBUILDING VLOG IT #4",
            likes: 120,
            views: 600,
            tags: ["IT", "FUN", "LSAC"]
        }
    ]

    const mostLiked = [
        {
            id: 101,
            thumbnail: thumb1,
            title: "RAFFA & HAMPI VS USAIN BOLT VLOG IT #66",
            likes: 300,
            views: 1000,
            tags: ["IT", "SPORT", "Raffa", "Hampi"]
        },
        {
            id: 102,
            thumbnail: thumb1,
            title: "TEAMBUILDING VLOG IT #4",
            likes: 120,
            views: 600,
            tags: ["IT", "FUN", "LSAC"]
        }
    ]


    return (
        <div>
            <Navbar esteLogat={esteLogat}></Navbar>

            <div className='vlogs-background'>

                <div className='search-bar'>
                    <input type="text" placeholder="Search" ></input>
                    <img src={search}></img>
                </div>

                <div className='vlogs-layout'>

                    <section className='vlogs-main'>
                        <h2>VLOGURI IT</h2>
                        <button type="button" className='filters-button'>
                            <img src={filter}></img>
                            Filters
                        </button>
                        <div className='vlogs-grid'>
                            {vloguri.map((vlog) => (
                                <VlogCard
                                    key={vlog.id}
                                    thumbnail={vlog.thumbnail}
                                    title={vlog.title}
                                    likes={vlog.likes}
                                    views={vlog.views}
                                    tags={vlog.tags}
                                ></VlogCard>
                            ))}
                        </div>
                    </section>

                    <section className='vlogs-side-bar'>
                        <h2> MOST LIKED</h2>
                        <div className='most-liked-list'>
                            {mostLiked.map((vlog) => (
                                <VlogCard
                                    key={vlog.id}
                                    thumbnail={vlog.thumbnail}
                                    title={vlog.title}
                                    likes={vlog.likes}
                                    views={vlog.views}
                                    tags={vlog.tags}
                                ></VlogCard>
                            ))}
                        </div>
                    </section>
                </div>

            </div>

        </div>
    )
}

export default Vlogs
