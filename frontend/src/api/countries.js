const PIXABAY_API_KEY = "54094959-7bea6c8f42bb705cb07b9766a"; // replace with your key

export async function getCountryImage(countryName) {
    try {
        const res = await fetch(
            `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(
                countryName
            )}&image_type=photo&category=places&orientation=horizontal&per_page=3`
        );
        const data = await res.json();
        if (data.hits && data.hits.length > 0) {
            return data.hits[0].webformatURL;
        }
    } catch (err) {
        console.error("Pixabay fetch error:", err);
    }
    // fallback image
    return "/placeholder-country.jpg";
}
