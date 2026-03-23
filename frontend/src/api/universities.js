// export const fetchUniversities = async (country = "France") => {
//     try {
//         const res = await fetch(
//             `http://universities.hipolabs.com/search?country=${encodeURIComponent(
//                 country
//             )}`
//         );

//         if (!res.ok) return [];

//         const data = await res.json();

//         return data.map((uni) => ({
//             ...uni,
//             description: "Top university for higher education programs.",
//         }));
//     } catch {
//         return [];
//     }
// };
