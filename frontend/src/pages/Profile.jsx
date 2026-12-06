import './Profile.css'

import Navbar from '../components/Navbar'
import AddVlogModal from '../components/AddVlogModal'
import VlogModal from '../components/VlogModal'
import TagFilter from '../components/TagFilter'

import thumb1 from '../assets/thumb1.png'
import thumb2 from '../assets/thumb2.png'
import viewsProfile from '../assets/views-profile.svg'
import profilePicture from '../assets/profilePicture.svg'

import { useState } from 'react'



function Profile({ paginaCurenta, esteLogat }) {
    const [arataModal, setArataModal] = useState(false)
    const [vlogSelectat, setVlogSelectat] = useState(null)
    const [taguriSelectate, setTaguriSelectate] = useState([])

    const user = {
        username: "MrLeast",
        subscribers: 1000
    }

    const myVlogs = [
        {
            id: 1,
            thumbnail: thumb1,
            title: "ASSESMENT CENTER VLOG IT #1",
            views: 200,
            tags: ["IT", "SEDINTA"],
            likes: 99,
            postedAt: "12h ago",
            description: "Primul vlog din seria Assessment Center, direct de la sedinta de pregatire cu echipa IT."
        },
        {
            id: 2,
            thumbnail: thumb2,
            title: "Cel mai smecher mentor",
            views: 150,
            tags: ["AURA"],
            likes: 120,
            postedAt: "1d ago",
            description: "Cele mai bune momente si sfaturi de la mentoratul din cadrul probei tehnice."
        },
        {
            id: 3,
            thumbnail: thumb1,
            title: "HACKATHON LSAC VLOG IT #3",
            views: 450,
            tags: ["IT", "HACKATHON"],
            likes: 215,
            postedAt: "2d ago",
            description: "24 de ore de cod, cafea si debugging la hackathon-ul organizat de LSAC."
        },
        {
            id: 4,
            thumbnail: thumb2,
            title: "TEAMBUILDING VLOG IT #4",
            views: 600,
            tags: ["IT", "FUN"],
            likes: 310,
            postedAt: "4d ago",
            description: "Rezumatul weekend-ului de teambuilding cu activitati si jocuri de echipa."
        },
        {
            id: 5,
            thumbnail: thumb1,
            title: "WORKSHOP REACT VLOG IT #5",
            views: 320,
            tags: ["IT", "REACT"],
            likes: 145,
            postedAt: "1w ago",
            description: "Sesiune practica despre componente, props si useState in React."
        },
        {
            id: 6,
            thumbnail: thumb2,
            title: "BACKEND NIGHT VLOG IT #6",
            views: 180,
            tags: ["IT", "CODE"],
            likes: 88,
            postedAt: "2w ago",
            description: "Introducere in Node.js, Express si primele rute API conectate la baza de date."
        }
    ]

    const taguriDisponibile = [...new Set(myVlogs.flatMap((vlog) => vlog.tags))]
    const vloguriFiltrate = myVlogs.filter((vlog) => {
        return (
            taguriSelectate.length === 0 || vlog.tags.some((tag) => taguriSelectate.includes(tag))
        )
    })

    return (
        <div>
            <Navbar esteLogat={esteLogat} paginaCurenta={paginaCurenta}></Navbar>

            <div className='profile-background'>

                <div className='profile-container'>

                    <div className='profile-header'>

                        <img src={profilePicture}></img>
                        <div className='profile-info'>
                            <h1>{user.username}</h1>
                            <div className='profile-stats'>
                                Subscribers: {user.subscribers}
                                <button type="button">Edit Profile</button>
                            </div>
                        </div>
                        
                    </div>

                    <hr className='profile-divider'/>

                    <div className='my-vlogs-header'>
                        <button type='button' onClick={() => setArataModal(true)}>Create Post</button>
                        <h2>My Vlogs</h2>
                        <TagFilter taguriDisponibile={taguriDisponibile} taguriSelectate={taguriSelectate} setTaguriSelectate={setTaguriSelectate}></TagFilter>
                    </div>

                    <div className='my-vlogs-grid'>
                        {vloguriFiltrate.map((vlog) => (
                            <div key={vlog.id} className='vlog-Profile-card' onClick={() => setVlogSelectat(vlog)}>
                                <img src={vlog.thumbnail} className='vlog-thumbnail-profile'></img>
                                <div>
                                    <h3>{vlog.title}</h3>
                                    <button type='button'>⋮</button>
                                </div>
                                <div className='vlog-profile-views'>
                                    <img src={viewsProfile}></img>
                                    <p>{vlog.views}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>

            </div>

            {arataModal && (
                <AddVlogModal onClose={() => setArataModal(false)}></AddVlogModal>
            )}

            {vlogSelectat && (
                <VlogModal onClose={() => setVlogSelectat(null)} vlog={vlogSelectat}></VlogModal>
            )}

        </div>
    )
}

export default Profile
