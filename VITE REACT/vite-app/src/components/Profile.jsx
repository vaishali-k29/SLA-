import { Link } from "react-router-dom";

function Profile(){
    return(
        <>
        <p style={{maxwidth:"550px",fontSize:"18px", textAlign:"justify"}}>Dr. A. P. J. Abdul Kalam was a remarkable scientist, visionary leader, and beloved teacher who inspired millions across the world. Born in Rameswaram in 1931, he came from a simple family and worked as a newspaper boy during his childhood to support his home. After studying physics and then aerospace engineering, he joined DRDO and ISRO, where he played a major role in India’s space and defence achievements. Kalam contributed significantly to the Pokhran-II nuclear tests in 1998, which established India as a strong nuclear nation.

Apart from being a brilliant scientist, Kalam was known for his humility, discipline, and deep respect for all religions. He enjoyed reading the Bhagavad Gita, wrote poems in Tamil, and played the Veena during his free time. In 2002, he became the 11th President of India and was lovingly called the “People’s President” because of his simplicity and his special connection with students. He often encouraged young minds to dream big and work hard.

After completing his presidency, he continued teaching at several institutes, believing that education was the greatest tool for progress. Dr. Kalam passed away in 2015 while delivering a lecture, leaving behind a legacy of inspiration, knowledge, and hope.</p>
        
        <Link to="/about">about </Link>
        </>
    )
}
export default Profile;