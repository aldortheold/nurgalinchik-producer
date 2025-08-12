import { useEffect } from 'react';
import { motion } from 'framer-motion';

function Home({ setPage }) {

    useEffect(() => {
        document.title = "Nurgali Ernist — Producer, Singer, Songwriter";
        setPage("/");
    });

    return (
        <motion.div
            className='home'
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.5}}
        >
            <img src="portrait.jpg" className="portrait" />
            <div className="description">
                <h1>Nurgali Ernist — Producer, Singer, Songwriter</h1>
                <p>My music began as a simple wish to write songs that bring peace and point people back to the hope I find in the Bible. I try to turn those stories and feelings into calm, honest music you can listen to when you need to slow down.</p>
                <p>I also make lo-fi covers with some of my friends from the United States — we take familiar songs and give them a warm, laid-back spin. Those tracks are a space for experimentation and a little piece of our friendship out in the world.</p>
                <p>I’m focused on growing as a producer, singer, and songwriter. Whether it’s an original inspired by scripture or a chill cover, I hope my music brings someone a moment of peace and a closer feel to God.</p>
            </div>
        </motion.div>
    )
}

export default Home