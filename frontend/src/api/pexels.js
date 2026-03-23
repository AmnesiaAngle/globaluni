const PEXELS_API_KEY = "7tG1b69IUsoLOzSGn3S1vBNLn8awOzTVoehOkJMJDiR0CixrEqitlEso";


export const fetchUniversityImage = async (universityName) => {
    try {
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${encodeURIComponent(
                universityName + " campus"
            )}&per_page=1`,
            { headers: { Authorization: PEXELS_API_KEY } }
        );
        const data = await res.json();
        if (data.photos && data.photos.length > 0) {
            return data.photos[0].src.medium;
        }
    } catch (err) {
        console.log(`No Pexels image for ${universityName}`);
    }
    // fallback image
    return `https://picsum.photos/400/300?random=${Math.floor(Math.random() * 1000)}`;
};

