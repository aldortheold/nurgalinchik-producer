import { useEffect } from 'react';
import { motion } from 'framer-motion';

function Inspirations({ setPage }) {

    useEffect(() => {
        document.title = "Musical Influences — Nurgali Ernist";
        setPage("/inspirations");
    });

    return (
        <motion.div
            className='inspirations'
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.5}}
        >
            <div className="description">
                <h1>Musical Influences</h1>
                <p>I draw inspiration from artists like Powfu and Twenty One Pilots, who blend vulnerability, poetry, and honesty into their lyrics. Their ability to turn pain into melody and doubt into anthems reminds me that music is more than entertainment—it’s a lifeline.</p>
                <h2>Lyrics & Stories</h2>
                <p>Every line I write comes from a real place—personal struggles, quiet moments, and the battles between fear and faith. Whether it’s heartbreak, hope, or the search for meaning, my songs are pages from my own story.</p>
                <h2>Faith & Creativity</h2>
                <p>As a Christian, my music is also a reflection of my journey with God—the doubts, the grace, and the moments where I’ve felt His presence in the chaos. I believe art can be worship, and even in the darkest lyrics, there’s room for light.</p>
                <p>At the end of the day, I want my music to be honest. If one person hears a song and feels less alone, then I’ve done what I set out to do.</p>
            </div>
        </motion.div>
    )
}

export default Inspirations