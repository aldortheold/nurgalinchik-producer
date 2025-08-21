import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SocialSvg from './components/SocialSvg';
import { motion } from 'framer-motion';

function Contact({ setPage }) {

    const navigate = useNavigate();

    useEffect(() => {
        document.title = "Contact Me — Nurgali Ernist";
        setPage("/contact");
    });

    return (
        <motion.div
            className='contact'
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.5}}
        >
            <div className="description">
                <h2>Reach Out To Me!</h2>
                <p style={{ fontStyle: "italic" }}>I’d love to hear from you — whether it’s about music, collaborations, or just to say hello.</p>
                <div className="contact-links">
                    <a href="mailto:nurgerni@gmail.com">
                        <SocialSvg social="Email" color="var(--link-hover-color)" />
                        Email
                    </a>
                    <a href="https://instagram.com/nurgalinchik">
                        <SocialSvg social="Instagram" color="var(--link-hover-color)" />
                        Instagram
                    </a>
                </div>
                <p>Listen to my music on any of the platforms below or through the <a onClick={() => navigate("/music")}>Music</a> section!</p>
                <div className="contact-links">
                    <a href="https://open.spotify.com/artist/2fzpbREaPDWVpAYew9OYJF">
                        <SocialSvg social="Spotify" color="var(--link-hover-color)" />
                        Spotify
                    </a>
                    <a href="https://www.youtube.com/channel/UCTgtn7OKuYoLUERbbWazFPQ">
                        <SocialSvg social="YouTube" color="var(--link-hover-color)" />
                        YouTube
                    </a>
                </div>
                <div style={{ height: "20px" }} />
                <div className="contact-links">
                    <a href="https://music.apple.com/us/artist/nurgalinchik/1585554329">
                        <SocialSvg social="Apple Music" color="var(--link-hover-color)" />
                        Apple Music
                    </a>
                    <a href="https://soundcloud.com/nurgalinchik">
                        <SocialSvg social="SoundCloud" color="var(--link-hover-color)" />
                        SoundCloud
                    </a>
                </div>
            </div>
        </motion.div>
    )
}

export default Contact