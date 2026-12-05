import './Vlogs.css'

import VlogCard from '../components/VlogCard'
import VlogModal from '../components/VlogModal'
import thumb1 from '../assets/thumb1.png'
import thumb2 from '../assets/thumb2.png'
import thumb3 from '../assets/thumb3.png'
import Navbar from '../components/Navbar'
import search from '../assets/search.svg'
import filter from '../assets/filter.svg'

import { useState } from 'react'

function Vlogs({ esteLogat }) {
    const [arataFiltre, setArataFiltre] = useState(false)
    const [textIntrodus, setTextIntrodus] = useState("")
    const [tagIntrodus, setTagIntrodus] = useState("")
    const [vlogSelectat, setVlogSelectat] = useState(null)

    const vloguri = [
        {
            id: 1,
            thumbnail: thumb1,
            title: "ASSESMENT CENTER VLOG IT #1",
            likes: 100,
            views: 200,
            tags: ["IT", "SEDINTA"],
            postedAt: "12h ago",
            description: "Primul vlog din seria Assessment Center, direct de la sedinta de pregatire cu echipa IT."
        },
        {
            id: 2,
            thumbnail: thumb2,
            title: "Cel mai smecher mentor",
            likes: 30,
            views: 200,
            tags: ["AURA"],
            postedAt: "1d ago",
            description: "Cele mai bune momente si sfaturi de la mentoratul din cadrul probei tehnice."
        },
        {
            id: 3,
            thumbnail: thumb1,
            title: "HACKATHON LSAC VLOG IT #3",
            likes: 85,
            views: 450,
            tags: ["IT", "HACKATHON", "CODE"],
            postedAt: "2d ago",
            description: "24 de ore de cod, cafea si debugging la hackathon-ul organizat de LSAC."
        },
        {
            id: 4,
            thumbnail: thumb1,
            title: "TEAMBUILDING VLOG IT #4",
            likes: 120,
            views: 600,
            tags: ["IT", "FUN", "LSAC"],
            postedAt: "4d ago",
            description: "Rezumatul weekend-ului de teambuilding cu activitati si jocuri de echipa."
        }
    ]

    const mostLiked = [
        {
            id: 101,
            thumbnail: thumb1,
            title: "RAFFA & HAMPI VS USAIN BOLT VLOG IT #66",
            likes: 300,
            views: 1000,
            tags: ["IT", "SPORT", "Raffa", "Hampi"],
            postedAt: "3d ago",
            description: "Cursa de viteza legendara filmata in campus, cu cele mai intense momente ale zilei."
        },
        {
            id: 102,
            thumbnail: thumb1,
            title: "TEAMBUILDING VLOG IT #4",
            likes: 120,
            views: 600,
            tags: ["IT", "FUN", "LSAC"],
            postedAt: "4d ago",
            description: "Rezumatul weekend-ului de teambuilding cu activitati si jocuri de echipa."
        }
    ]

    const vloguriFiltrate = vloguri.filter((vlog) => {
        const potrivireNume = vlog.title.toLowerCase().includes(textIntrodus.toLowerCase())
        const potrivireTag = tagIntrodus === "" || vlog.tags.some((tag) => tag.toLowerCase().includes(tagIntrodus.toLowerCase()))
        return potrivireNume && potrivireTag
    })

    return (
        <div>
            <Navbar esteLogat={esteLogat}></Navbar>

            <div className='vlogs-background'>

                <div className='search-bar'>
                    <input type="text" placeholder="Search" value={textIntrodus} onChange={(e) => setTextIntrodus(e.target.value)}></input>
                    <img src={search}></img>
                </div>

                <div className='vlogs-layout'>

                    <section className='vlogs-main'>
                        <h2>VLOGURI IT</h2>

                        <div className='filtre-edit'>

                            <button type="button" className='filters-button' onClick={() => setArataFiltre(!arataFiltre)}>
                                <img src={filter}></img>
                                Filters
                            </button>
                            {arataFiltre && (
                                <div className='caseta-filtre'>
                                    <p>FILTER BY TAGS</p>
                                    <input type='text' placeholder='Search...' value={tagIntrodus} onChange={(e) => setTagIntrodus(e.target.value)}></input>
                                </div>
                            )}

                        </div>

                        <div className='vlogs-grid'>
                            {vloguriFiltrate.map((vlog) => (
                                <VlogCard
                                    key={vlog.id}
                                    thumbnail={vlog.thumbnail}
                                    title={vlog.title}
                                    likes={vlog.likes}
                                    views={vlog.views}
                                    tags={vlog.tags}
                                    onClick={() => setVlogSelectat(vlog)}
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
                                    onClick={() => setVlogSelectat(vlog)}
                                ></VlogCard>
                            ))}
                        </div>
                    </section>
                </div>

            </div>

            {vlogSelectat && (
                <VlogModal vlog={vlogSelectat} onClose={() => setVlogSelectat(null)}></VlogModal>
            )}

        </div>
    )
}

export default Vlogs
