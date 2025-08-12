import { useState, useEffect, useRef } from 'react';
import SocialSvg from './components/SocialSvg';
import { motion } from 'framer-motion';

const socials = ["Spotify", "YouTube", "Apple Music"];

function Music({ setPage }) {

    const [social, setSocial] = useState("Spotify");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        document.title = "Music — Nurgali Ernist";
        setPage("/music");
    });

    const socialsRef = useRef(null);
    const arrowSvg = useRef(null);

    function toggleMenu() {
        arrowSvg.current.classList.toggle("open");
        if (!menuOpen) {
            setMenuOpen(true);
            socialsRef.current.show();
        }
        else {
            setMenuOpen(false);
            socialsRef.current.close();
        }
    };

    function changeEmbed(option) {
        setSocial(option);
        arrowSvg.current.classList.remove("open");
        setMenuOpen(false);
        socialsRef.current.close();
    }


    return (
        <motion.div
            className='music'
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.5}}
        >
            <div className="embed">
                <button onClick={toggleMenu}>
                    <div className="current-social">
                        <SocialSvg social={social} />
                        {social}
                    </div>
                    <svg ref={arrowSvg} className="social-arrow" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="M480-360 280-560h400L480-360Z"/></svg>
                </button>
                {social === "Spotify" && <iframe src="https://open.spotify.com/embed/artist/2fzpbREaPDWVpAYew9OYJF?utm_source=generator&theme=0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />}
                {social === "YouTube" && <iframe src="http://www.youtube.com/embed/videoseries?list=UUTgtn7OKuYoLUERbbWazFPQ" />}
                {social === "Apple Music" && <iframe title="Media player" src="https://embed.music.apple.com/us/album/make-for-me-a-way-single/1826504604?itscg=30200&amp;itsct=music_box_player&amp;ls=1&amp;app=music&amp;mttnsubad=1826504604&amp;theme=dark" id="embedPlayer" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation" allow="autoplay ; encrypted-media; clipboard-write" />}
            </div>
            <div className="description">
                <h1>My Music Journey</h1>
                <p>I have been into music since I was very young. My very first instrument was a recorder that my mother bought me. After playing it for a little bit, I started going to music school and learned to play the flute, which I often use in my songs. I also started playing the piano and ukulele.</p>
                <p>My music production journey started in 2019. I made fun beats that I liked with stock FL Studio synthesizers. Recently, I started writing songs and using my own voice as vocals. With that, I use all the experience I have gained over the years to make instrumentals.</p>
                <p>I mostly make electronic lo-fi tracks with a nostalgic, melodic feel, using real instruments. For most of my lyrics, I use passages from the Bible as a starting point and layer them with my honest feelings and thoughts. I hope you find my music comforting!</p>
            </div>
            <dialog className="socials" ref={socialsRef} closedby="any" onClose={() => {
                arrowSvg.current.classList.remove("open");
                setMenuOpen(false);
            }}>
                <ul>{socials.map((item, index) =>
                    <div key={index} onClick={() => changeEmbed(item)} className="social-option">
                        <SocialSvg social={item} />
                        <li>{item}</li>
                    </div>
                )}</ul>
            </dialog>
        </motion.div>
    )
}

export default Music