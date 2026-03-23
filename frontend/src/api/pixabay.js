const PIXABAY_KEY = "54094959-7bea6c8f42bb705cb07b9766a";

export async function getPixabayImage(query) {
    try {
        const res = await fetch(
            `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodeURIComponent(
                query
            )}&image_type=photo&orientation=horizontal&per_page=5`
        );

        const data = await res.json();

        if (data.hits && data.hits.length > 0) {
            const randomIndex = Math.floor(Math.random() * data.hits.length);
            return data.hits[randomIndex].largeImageURL;
        }

        return null;
    } catch (error) {
        console.error("Pixabay error:", error);
        return null;
    }
}