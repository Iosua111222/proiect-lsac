import './AddVlogModal.css'

import agrafa from '../assets/agrafa.svg'
import { useState } from 'react'

function AddVlogModal({ onClose }) {
    const [videoName, setVideoName] = useState("")
    const [description, setDescription] = useState("")
    const [tags, setTags] = useState("")
    const [mesaj, setMesaj] = useState("")

    function handleSubmit(e) {
        e.preventDefault()

        if (videoName.trim() === "" || description.trim() === "") {
            setMesaj("Nu ai introdus datele cum trebuie!")
            return
        }

        setMesaj("Datele au fost salvate")
        setVideoName("")
        setDescription("")
        setTags("")
    }

    return(
        <div className='modal-overlay'>

            <div className='modal-box'>

                <button type='button' className='modal-close' onClick={onClose}>x</button>
                <div className='modal-upload-zone'>
                    <button type='button' className='upload-video'>
                        <img src={agrafa}></img>
                        Upload video
                    </button>
                </div>

                <form className='vlog-form' onSubmit={handleSubmit}>
                    <div className='modal-field'>
                        <label>Video name:</label>
                        <input type='text' value={videoName} onChange={(e) => setVideoName(e.target.value)}></input>
                    </div>
                    <div className='modal-field'>
                        <label>Description:</label>
                        <input type='text' value={description} onChange={(e) => setDescription(e.target.value)}></input>
                    </div>
                    <div className='modal-field'>
                        <label>Tags:</label>
                        <input type='text' value={tags} onChange={(e) => setTags(e.target.value)}></input>
                    </div>
                    <button type='submit' className='submit-vlog-post'>
                        Post vlog
                    </button>
                    {mesaj && (
                        <p className='modal-message'>{mesaj}</p>
                    )}
                </form>

            </div>

        </div>
    )
}

export default AddVlogModal
