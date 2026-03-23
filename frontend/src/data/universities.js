const universities = {
    "North Africa": {
        "Algeria": [
            { "name": "University of Abou Bekr Belkaid", "city": "Tlemcen", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Universit%C3%A9_de_Tlemcen_-_1709933317336.jpg/2560px-Universit%C3%A9_de_Tlemcen_-_1709933317336.jpg" },
            { "name": "University of Science and Technology Houari Boumediene", "city": "Algiers", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://upload.wikimedia.org/wikipedia/commons/f/f9/USTHB_en_%C3%A9t%C3%A9.jpg" },
            { "name": "Badji Mokhtar University", "city": "Annaba", "categories": ["Technology & Engineering"], "image": "https://upload.wikimedia.org/wikipedia/commons/d/da/%D8%AC%D8%A7%D9%85%D8%B9%D8%A9_%D8%A8%D8%A7%D8%AC%D9%8A_%D9%85%D8%AE%D8%AA%D8%A7%D8%B1_%D8%A7%D9%84%D8%A8%D9%88%D9%86%D9%8A.jpg" },
            { "name": "Saad Dahlab University", "city": "Blida", "categories": ["Technology & Engineering"], "image": "https://image.free-apply.com/gallery/l/uni/gallery/lg/1001200057/9e2a6a77b50bb67d1f6f5e09f7d8edf793d7ad6b.jpg?s=640" },
            { "name": "Mohamed Boudiaf University", "city": "M'sila", "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"], "image": "https://media.licdn.com/dms/image/v2/C4D1BAQHZDyX51nHCjw/company-background_10000/company-background_10000/0/1583662655402/usto_mb_cover?e=2147483647&v=beta&t=81MC_-G9U5NfcCfuJyZ4LxTJLGoGvyj3asgpVW457WQ" },
            { "name": "Frères Mentouri University", "city": "Constantine", "categories": ["Humanities & Social Sciences"], "image": "https://elwatan.dz/wp-content/uploads/storage/23063/UNIVERSITE.gif" },
            { "name": "Kasdi Merbah University", "city": "Ouargla", "categories": ["Technology & Engineering"], "image": "https://upload.wikimedia.org/wikipedia/commons/0/0e/UKMO_Rectorat.jpg" },
            { "name": "Abdelhamid Ibn Badis University", "city": "Mostaganem", "categories": ["Humanities & Social Sciences"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvRZR7GLlf4hMD5Ij9gQIOh_-7TdxUcn4l0Q&s" },
            { "name": "Ferhat Abbas University", "city": "Sétif", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://elwatan.dz/wp-content/uploads/2026/01/UNIV-SETIF.gif" },
            { "name": "University of Batna", "city": "Batna", "categories": ["Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIljOREcHUofmRVU0bQLOen-ypc2DGoNA7Wg&s" },
            { "name": "Mouloud Mammeri University", "city": "Tizi Ouzou", "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"], "image": "https://www.ummto.dz/wp-content/uploads/2021/10/Tamda.webp" },
            { "name": "Amar Telidji University", "city": "Laghouat", "categories": ["Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWHL7mGrxk6RQDNLFkrHZU6TkJHtp6bIJ5jQ&s" },
            { "name": "Yahia Fares University", "city": "Médéa", "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences"], "image": "https://elwatan.dz/wp-content/uploads/storage/42654/universite-yahia-fares-medea.webp" },
            { "name": "Mohamed Khider University", "city": "Biskra", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://studyinalgeria.dz//storage/Uploads/pages/75/_about_us_photo_1742863463.jpg" },
            { "name": "University of Jijel", "city": "Jijel", "categories": ["Technology & Engineering"], "image": "https://biblio.univ-jijel.dz/bibliotheque-centrale/img/bib-acceuil.jpg" },
            { "name": "University of Tiaret", "city": "Tiaret", "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"], "image": "https://elwatan.dz/wp-content/uploads/storage/54614/UNIV.jpg" },
            { "name": "University of Skikda", "city": "Skikda", "categories": ["Technology & Engineering"], "image": "https://image.free-apply.com/gallery/l/uni/gallery/lg/1001200001/86f525f368e2af129d425dfc37adf7b0d90b5f96.jpg?s=640" },
            { "name": "Hassiba Benbouali University", "city": "Chlef", "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_sU6a_cXKyzbiLzrIHBSvBQwzZmot5EY5pw&s" },
            { "name": "University of Tébessa", "city": "Tébessa", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://leprovincial.dz/wp-content/uploads/2023/09/3-min-12.jpg" },
            { "name": "Larbi Ben M’Hidi University", "city": "Oum El Bouaghi", "categories": ["Technology & Engineering", "Natural & Applied Sciences"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiExdmqwYDzcQhN_7NBrFMnmS59MxhdST9Tg&s" },
            { "name": "University of Béjaïa", "city": "Béjaïa", "categories": ["Technology & Engineering", "Humanities & Social Sciences"], "image": "https://elwatan.dz/wp-content/uploads/storage/52460/UNIV.jpg" },
            { "name": "Ibn Khaldoun University", "city": "Tiaret", "categories": ["Humanities & Social Sciences"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRT_KTGb_aNimw_trv-2yQ2K3Kd2nnFIqHOeQ&s" },
            { "name": "University of Bordj Bou Arreridj", "city": "Bordj Bou Arreridj", "categories": ["Technology & Engineering"], "image": "https://studyinalgeria.dz//storage/Uploads/pages/18780/_about_us_photo_1742813778.jpg" },
            { "name": "University of Laghouat", "city": "Laghouat", "categories": ["Natural & Applied Sciences", "Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgmXUNOP2oVRlKZK99TQm-l_P5MeYYEOjQaQ&s" },
            { "name": "University of Saïda", "city": "Saïda", "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences"], "image": "https://www.univ-saida.dz/jiprob1/wp-content/uploads/sites/41/2022/02/index-1.jpg" },
            { "name": "University of Tlemcen", "city": "Tlemcen", "categories": ["Technology & Engineering"], "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Universit%C3%A9_de_Tlemcen_-_1709933317336.jpg/330px-Universit%C3%A9_de_Tlemcen_-_1709933317336.jpg" },
            { "name": "University of Guelma", "city": "Guelma", "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences"], "image": "https://vrdpo.univ-guelma.dz/sites/vrdpo.univ-guelma.dz/files/pictures/IMAG1883_1.jpg" },
            { "name": "University of Relizane", "city": "Relizane", "categories": ["Technology & Engineering"], "image": "https://univ-relizane.dz/wp-content/uploads/2025/09/DSC04135-1-scaled.jpg" }
        ]

        , "Morocco": [
            { "name": "Université Mohammed V", "city": "Rabat", "categories": ["Technology & Engineering", "Arts", "Law & Political Studies"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqWhCbbC7LZGiESXACdLzpodh66XmPSKSfKg&s" },
            { "name": "Université Hassan II", "city": "Casablanca", "categories": ["Technology & Engineering", "Business & Economics"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyCa0iYk5kmK0Vt0f_2x9AK-p4F3IRyFinVw&s" },
            { "name": "Université Cadi Ayyad", "city": "Marrakech", "categories": ["Natural & Applied Sciences", "Health & Medicine", "Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmBtBfoA5WkjludhjgXI7VmZXSsZVvfhT_bQ&sg" },
            { "name": "Université Sidi Mohamed Ben Abdellah", "city": "Fès", "categories": ["Natural & Applied Sciences", "Arts, Design & Media", "Law & Political Studies"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQmY3xmCqXUxnsnA2wH9TbwBt8YqTeP8qqyA&s" },
            { "name": "Université Abdelmalek Essaâdi", "city": "Tétouan", "categories": ["Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3SasWKcdywoowtSV76n7gEa6ld2PW0NLz1A&s" },
            { "name": "Université Ibn Tofail", "city": "Kénitra", "categories": ["Natural & Applied Sciences", "Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmvOVkRDWPFclK4FlndOJc-FQVVsdWMVNigA&s" },
            { "name": "Université Moulay Ismaïl", "city": "Meknès", "categories": ["Arts, Design & Media", "Humanities & Social Sciences", "Natural & Applied Sciences"], "image": "https://www.umi.ac.ma/wp-content/uploads/2025/04/pu-768x448.webp" },
            { "name": "Université Hassan Premier", "city": "Oujda", "categories": ["Technology & Engineering", "Business & Economics"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTP9bp5B995iBfhOh1Nr41d7Ej4ls_jZsrivA&s" },
            { "name": "Université Chouaib Doukkali", "city": "El Jadida", "categories": ["Natural & Applied Sciences", "Arts, Design & Media"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1vA51858-pE-X7Q7jywMFHqcsuRskvT9grw&s" },
            { "name": "Université Ibn Zohr", "city": "Agadir", "categories": ["Technology & Engineering", "Business & Economics"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW4M_FuPDFgwkMT7X8cVMF--tqhprSc5fgnQ&s" },
            { "name": "Université Sultan Moulay Slimane", "city": "Beni Mellal", "categories": ["Natural & Applied Sciences", "Technology & Engineering"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7EOPDVDdY94lWsDh1yUdIRnqzkQrLMZ4wUw&s" },
            { "name": "Université Al Akhawayn", "city": "Ifrane", "categories": ["Arts, Design & Media", "Humanities & Social Sciences", "Business & Economics"], "image": "https://i.ytimg.com/vi/mgfCVqLI7Mg/maxresdefault.jpg" },
            { "name": "Université Mohammed Premier", "city": "Oujda", "categories": ["Natural & Applied Sciences", "Health & Medicine"], "image": "https://www.eurosci.net/sites/default/files/campus-ump.png" },
            { "name": "Université Hassan II - Mohammedia", "city": "Mohammedia", "categories": ["Technology & Engineering", "Business & Economics"], "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAcjwPC040WbK4Sp8IDUrSMjCeGu0dtrx3SQ&s" },
            { "name": "Université Abdelmalek Essaadi - Tétouan", "city": "Tétouan", "categories": ["Arts, Design & Media", "Technology & Engineering"], "image": "https://www.maroc24.com/fr/wp-content/uploads/2023/09/Universite-Abdelmalek-Essaadi.jpg" }
        ]
        , "Tunisia": [
            {
                "name": "University of Tunis El Manar",
                "city": "Tunis",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvTrk4v6QOljY8QMNlwcWX0cgAXop3CVEqRg&s"
            },
            {
                "name": "University of Carthage",
                "city": "Tunis",
                "categories": ["Arts, Design & Media", "Natural & Applied Sciences"],
                "image": "https://pmo.ucar.rnu.tn/web/image/1168-d3a22897/a11.%20UCAR.jpg"
            },
            {
                "name": "University of Sfax",
                "city": "Sfax",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST4kYiOZJy_wTjo8xfbMMidNmC0mmu37yZlw&s"
            },
            {
                "name": "University of Monastir",
                "city": "Monastir",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSk5pxixibh8KjXVqTmSzw_wtdLMTitCsr_8A&s"
            },
            {
                "name": "University of Sousse",
                "city": "Sousse",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJREzMsWIMpqszKzenSk1FLcHszEZm13s0_g&s"
            },
            {
                "name": "University of Manouba",
                "city": "Manouba",
                "categories": ["Humanities & Social Sciences", "Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRI_nmESnAc-k_TImd5eW7sw_espGQvPsrv-w&s"
            },
            {
                "name": "University of Gabes",
                "city": "Gabes",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://media.licdn.com/dms/image/v2/C4E1BAQGmX2LlVu4spA/company-background_1536_768/company-background_1536_768/0/1584193014784?e=2147483647&v=beta&t=-0H5HRKLu1ikWce6_YwOKwwpefXo0Xd5MREStiNfowM"
            },
            {
                "name": "University of Kairouan",
                "city": "Kairouan",
                "categories": ["Arts, Design & Media", "Law & Political Studies"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXxY9gDLIbEKMpf_F8pEaaPBLUMh5dIHLzKw&s"
            },
            {
                "name": "University of Gafsa",
                "city": "Gafsa",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://upload.wikimedia.org/wikipedia/commons/0/02/ISET_Gafsa_2.jpg"
            },
            {
                "name": "University of Jendouba",
                "city": "Jendouba",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFJ0oLwP7qWDs7Vg65xIcSLPS1CcrpkgYZVQ&s"
            },
            {
                "name": "National School of Engineers of Tunis",
                "city": "Tunis",
                "categories": ["Technology & Engineering"],
                "image": "https://upload.wikimedia.org/wikipedia/commons/a/ae/ENIT.jpg"
            },
            {
                "name": "National School of Engineers of Sfax",
                "city": "Sfax",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwBYSXfotmzhJ34qlhwjB_VH_e5AfSYW9blA&s"
            },
            {
                "name": "National School of Computer Science",
                "city": "Tunis",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8LWKmp7STrvO_-pOzPSZroP2D-STGDJXqwQ&s"
            },
            {
                "name": "Higher Institute of Technological Studies Tunis",
                "city": "Tunis",
                "categories": ["Technology & Engineering"],
                "image": "https://media.licdn.com/dms/image/v2/C4D1BAQHciV97c3wI8A/company-background_10000/company-background_10000/0/1583500664163/institutsuprieurdestudestechnologiquedenabeul_cover?e=2147483647&v=beta&t=t_l1Z2gTgd4neXYpGCAu-GzXTPJoS2wtbJZFjD9uI2E"
            },
            {
                "name": "Higher Institute of Languages",
                "city": "Tunis",
                "categories": ["Tourism & Languages", "Arts, Design & Media"],
                "image": "https://image.free-apply.com/gallery/l/uni/gallery/lg/1078800107/674a0694c55876569ad0d8d0a1fa0c77eb15acae.jpg?s=640"
            }
        ], "Egypt": [
            {
                "name": "Cairo University",
                "city": "Giza",
                "categories": ["Technology & Engineering", "Arts", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT0_kXAVMWFVzqJpBdb7EJDGJuLX3uMn5TAwA&s"
            },
            {
                "name": "Ain Shams University",
                "city": "Cairo",
                "categories": ["Natural & Applied Sciences", "Health & Medicine", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ66Z3l5P6k_LjfckLuZjMnhD-8GXoo-NeYSQ&s"
            },
            {
                "name": "Alexandria University",
                "city": "Alexandria",
                "categories": ["Technology & Engineering", "Arts", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGG93aeuSogA94nQA19JnOVXU18nK_z1MNpQ&s"
            },
            {
                "name": "Mansoura University",
                "city": "Mansoura",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFBCLe6QlpcW6KbOIwUApsb5QFjovBqeOQVQ&s"
            },
            {
                "name": "Helwan University",
                "city": "Cairo",
                "categories": ["Arts, Design & Media", "Technology & Engineering"],
                "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/%D8%AC%D8%A7%D9%85%D8%B9%D8%A9_%D8%AD%D9%84%D9%88%D8%A7%D9%86.jpg/330px-%D8%AC%D8%A7%D9%85%D8%B9%D8%A9_%D8%AD%D9%84%D9%88%D8%A7%D9%86.jpg"
            },
            {
                "name": "Assiut University",
                "city": "Assiut",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsb0yQgULIP9xgsdGdKeJJhi_M80JLzPnuag&s"
            },
            {
                "name": "Suez Canal University",
                "city": "Ismailia",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTog7IlIroq9eZFS3KrpcDSbiFG_8n6N7oSeg&s"
            },
            {
                "name": "Zagazig University",
                "city": "Zagazig",
                "categories": ["Natural & Applied Sciences", "Health & Medicine"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI0-e1os6Bhwj1BatqJT5tIWLh-RONiK-vlw&s"
            },
            {
                "name": "Tanta University",
                "city": "Tanta",
                "categories": ["Natural & Applied Sciences", "Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqNAGwkAXdYZjRPzR1uO2BA9gR2Gv2hm_Itw&s"
            },
            {
                "name": "Beni Suef University",
                "city": "Beni Suef",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Beni-Suef_University_main_bldg.jpg/1280px-Beni-Suef_University_main_bldg.jpg"
            },
            {
                "name": "German University in Cairo (GUC)",
                "city": "Cairo",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGzLfMcuMFXtSO3Hbp4Qc46dSp36V4Iiofjg&s"
            },
            {
                "name": "British University in Egypt (BUE)",
                "city": "Cairo",
                "categories": ["Business & Economics", "Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzagCJLepkMZNkXiEvESK_t7RynQotLxTyLw&s"
            },
            {
                "name": "American University in Cairo (AUC)",
                "city": "Cairo",
                "categories": ["Arts, Design & Media", "Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrrn7ZKibjuRoaeWSXl8IlrxuW6fgLx6DsGA&s"
            },
            {
                "name": "Pharos University in Alexandria",
                "city": "Alexandria",
                "categories": ["Natural & Applied Sciences", "Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHNq0yxXVog4acxou1VoeO-_1CsD6rXX4c-Q&s"
            },
            {
                "name": "Egypt-Japan University of Science and Technology (E-JUST)",
                "city": "Alexandria",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH2iKS_WY4Dk8Ih2iPgSv7MRU59gtdx6uXxw&s"
            }
        ]

    }, "Middle East": {
        "United Arab Emirates": [
            {
                "name": "United Arab Emirates University",
                "city": "Al Ain",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences", "Education"],
                "image": "https://dgjonesworld.com/uploads/UAE-University.jpeg"
            },
            {
                "name": "Khalifa University",
                "city": "Abu Dhabi",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZ9xvkvg-OVt1_LcwU0u1UyNOsyh5XKugu7g&s"
            },
            {
                "name": "American University of Sharjah",
                "city": "Sharjah",
                "categories": ["Arts, Design & Media", "Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgrOikaEDyT6754UmUv_E7MzdbuOSM9n5Nhg&s"
            },
            {
                "name": "University of Sharjah",
                "city": "Sharjah",
                "categories": ["Health & Medicine", "Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://studyabroadupdates.com/wp-content/uploads/2022/11/University-of-Sharjah-p-1024x670.webp"
            },
            {
                "name": "Zayed University",
                "city": "Abu Dhabi",
                "categories": ["Business & Economics", "Arts, Design & Media", "Education"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiE-hG5IMQKmTuaRNheF3o9Oz9rQyLd9WRSg&s"
            },
            {
                "name": "Abu Dhabi University",
                "city": "Abu Dhabi",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRvnfMoQOGRL7SOucVKD5htaLO7RTPOEofwGQ&s"
            },
            {
                "name": "Ajman University",
                "city": "Ajman",
                "categories": ["Health & Medicine", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShPbT5kJ1caLVt5fJav460TNgVfpljkflBvg&s"
            },
            {
                "name": "University of Dubai",
                "city": "Dubai",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrrv2wEa4rnSO3EA3j37j2oYTOkX0tWCwRJw&s"
            },
            {
                "name": "American University in Dubai",
                "city": "Dubai",
                "categories": ["Arts, Design & Media", "Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwJbXMNDfKSu9Lw8AJqLmrkwnVpupjo3ETeQ&s"
            },
            {
                "name": "Rochester Institute of Technology Dubai",
                "city": "Dubai",
                "categories": ["Technology & Engineering"],
                "image": "https://www.rit.edu/dubai/sites/rit.edu.dubai/files/inline-images/DSC_0275_0.jpg"
            },
            {
                "name": "Heriot-Watt University Dubai",
                "city": "Dubai",
                "categories": ["Technology & Engineering", "Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEbrIzTsWRrAI8gKwnC8TyEAi_QqhvBOyTrw&s"
            },
            {
                "name": "British University in Dubai",
                "city": "Dubai",
                "categories": ["Education", "Business & Economics"],
                "image": "https://www.highereducationdigest.com/wp-content/uploads/2021/05/2-22-550x330.jpg"
            },
            {
                "name": "Gulf Medical University",
                "city": "Ajman",
                "categories": ["Health & Medicine"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQL3YT8xqISif3jSZA6AP0kO3oAbnzDN10Dnw&s"
            },
            {
                "name": "Emirates Aviation University",
                "city": "Dubai",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPr8z7tG56XqCon2ez2ipOMcJCL2qjFYpL4A&s"
            },
            {
                "name": "University of Wollongong in Dubai",
                "city": "Dubai",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDbNxx7hyG3I6QBgWTxzCmLHwFE6D2ptiLuQ&s"
            }
        ], "Saudi Arabia": [
            {
                "name": "King Saud University",
                "city": "Riyadh",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences", "Education"],
                "image": "https://blog.wasalt.sa/en/wp-content/uploads/2024/09/King-Saud-University-Riyadh-Saudi-Arabia-1.jpg"
            },
            {
                "name": "King Abdulaziz University",
                "city": "Jeddah",
                "categories": ["Technology & Engineering", "Health & Medicine", "Natural & Applied Sciences"],
                "image": "https://www.arabisklondon.com/wp-content/uploads/2023/11/main_-_kau.png"
            },
            {
                "name": "King Fahd University of Petroleum and Minerals",
                "city": "Dhahran",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://www1.kfupm.edu.sa/images/default-source/default-album/dtvb9664a0b-cc3b-4a51-98a3-f7e684bdfef1.jpg?sfvrsn=48dfa676_1"
            },
            {
                "name": "King Khalid University",
                "city": "Abha",
                "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences"],
                "image": "https://www.kku.edu.sa/_next/image?url=%2Fimages%2Fuv-6-new.jpg&w=3840&q=75"
            },
            {
                "name": "Imam Abdulrahman Bin Faisal University",
                "city": "Dammam",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"],
                "image": "https://media.licdn.com/dms/image/v2/C561BAQEgFw23HotcNw/company-background_10000/company-background_10000/0/1583918263172?e=2147483647&v=beta&t=bNMAp0_uCHFa1Vn4PsFegKAyVLfdVOUPpnEX1rqINNk"
            },
            {
                "name": "Prince Sultan University",
                "city": "Riyadh",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRC4bvmmPe8qe9sqWEgpDLZ02I-whpMRslnEw&s"
            },
            {
                "name": "King Saud bin Abdulaziz University for Health Sciences",
                "city": "Riyadh",
                "categories": ["Health & Medicine", "Education"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRP6nICerMNEb90Hesb6WjcLgs9uDDquTUQg&s"
            },
            {
                "name": "Alfaisal University",
                "city": "Riyadh",
                "categories": ["Business & Economics", "Health & Medicine", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6YLd1io-hPSCdpefAkPN0HerlFZuUTgWv1g&s"
            },
            {
                "name": "Qassim University",
                "city": "Buraidah",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_QBn0EL-6owJQJzYMYJb0Oabbix3HBlKJwg&s"
            },
            {
                "name": "Taif University",
                "city": "Taif",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://saudipedia.com/var/site/storage/images/5/9/1/9/1549195-1-eng-GB/5be42313a2a5-81543.jpg"
            },
            {
                "name": "Umm al-Qura University",
                "city": "Mecca",
                "categories": ["Humanities & Social Sciences", "Education"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSMQrpRkxqJ0PEhBM8NP56qYcz4fUuaEA9AYw&s"
            },
            {
                "name": "Imam Mohammad Ibn Saud Islamic University",
                "city": "Riyadh",
                "categories": ["Law & Political Studies", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmB_65cWEsEaZC-u0LeDfGgFIk9OFUsXeKJA&s"
            },
            {
                "name": "King Abdullah University of Science and Technology",
                "city": "Thuwal",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://www.kaust.edu.sa/images/kaustlibraries/revamp/home/new-folder/Education-admission-offices.jpg"
            },
            {
                "name": "Prince Mohammad bin Fahd University",
                "city": "Al Khobar",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxyJXb1FQcN-sO3Q3q6UBXLK6Y2cb1QmUVkw&s"
            },
            {
                "name": "King Faisal University",
                "city": "Hofuf",
                "categories": ["Agriculture & Life Sciences", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2SaEuIQmH75yZoO38HtAPh9a9POXoIfZukQ&s"
            }
        ], "Qatar": [
            {
                "name": "Qatar University",
                "city": "Doha",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering", "Arts, Design & Media"],
                "image": "https://www.qu.edu.qa/Style%20Library/assets/images/gallery/bannerinner.jpg"
            },
            {
                "name": "Hamad Bin Khalifa University",
                "city": "Doha",
                "categories": ["Technology & Engineering", "Business & Economics", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyASOMyhOM5FwVgm8q4B2YhSBE6XKA8PuJaw&s"
            },
            {
                "name": "Weill Cornell Medicine – Qatar",
                "city": "Doha",
                "categories": ["Health & Medicine"],
                "image": "https://internationalaffairs.weill.cornell.edu/sites/default/files/wc_qatar_hero.jpeg"
            },
            {
                "name": "College of the North Atlantic",
                "city": "Doha",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuzSrlOel9zWxyNjWkOfhUYlDJB5t8LMOang&s"
            },
            {
                "name": "Carnegie Mellon University in Qatar",
                "city": "Doha",
                "categories": ["Technology & Engineering", "Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTg7NTx6-ddN_Ce2-szGWMOt1Uj7q5En5jZQ&s"
            },
            {
                "name": "Georgetown University in Qatar",
                "city": "Doha",
                "categories": ["Law & Political Studies", "Humanities & Social Sciences"],
                "image": "https://i.ytimg.com/vi/Bdn9xZCz3SQ/maxresdefault.jpg"
            },
            {
                "name": "Texas A&M University at Qatar",
                "city": "Doha",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://www.qatar.tamu.edu/assets/img/images/banners/building-banner.jpg"
            },
            {
                "name": "Northwestern University in Qatar",
                "city": "Doha",
                "categories": ["Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQGsxKbTGCwyYS5EuSWc0c1-Cqrq2IbbNVhg&s"
            },
            {
                "name": "Virginia Commonwealth University School of the Arts in Qatar",
                "city": "Doha",
                "categories": ["Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF6tjtJwfcodD1-YTFHOvpVTG6NEb5UzmLUw&s"
            },
            {
                "name": "HEC Paris in Qatar",
                "city": "Doha",
                "categories": ["Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWoDfdRfeWmhMl3hNm56qpX7IHLI83NxKsvA&s"
            },
            {
                "name": "University College London Qatar",
                "city": "Doha",
                "categories": ["Architecture & Planning", "Humanities & Social Sciences"],
                "image": "https://c.regencyholidays.com/blog/blog/content/images/2021/09/University-College-London-1.webp"
            },
            {
                "name": "Doha Institute for Graduate Studies",
                "city": "Doha",
                "categories": ["Humanities & Social Sciences", "Education"],
                "image": "https://www.dohainstitute.edu.qa/admin/Lists/AboutHistory/Attachments/4/DJI_0014.jpg"
            },
        ]

    }, "Asia": {
        "China": [
            {
                "name": "Tsinghua University",
                "city": "Beijing",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYuW7W0NMRibjwjkzPdPtOWBaemsHNNOzntw&s"
            },
            {
                "name": "Peking University",
                "city": "Beijing",
                "categories": ["Natural & Applied Sciences", "Law & Political Studies", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3vFIroTWrIvZM9N2FE_09XIgVVcmNAZAc2Q&s"
            },
            {
                "name": "Fudan University",
                "city": "Shanghai",
                "categories": ["Business & Economics", "Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-hA3ePWEnnzrFg-7lmNtnEZiU4VpgnYWLvQ&s1"
            },
            {
                "name": "Shanghai Jiao Tong University",
                "city": "Shanghai",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxEwcDuq03Wlwmc3UHmJoXcT5RAz3gFBmLcw&s"
            },
            {
                "name": "Zhejiang University",
                "city": "Hangzhou",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl5z0Vz1n97T9uq65vFeAclzK_hfGBK2WC-g&s"
            },
            {
                "name": "University of Science and Technology of China",
                "city": "Hefei",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://www.digiedupro.com/media/2020/05/University-of-Science-and-Technology-of-China-Slider-2.jpg"
            },
            {
                "name": "Nanjing University",
                "city": "Nanjing",
                "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoGUCfJKqvgsA3aNFcibhrQwfF0ZB2qxsrCg&s"
            },
            {
                "name": "Wuhan University",
                "city": "Wuhan",
                "categories": ["Law & Political Studies", "Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://media.licdn.com/dms/image/v2/C561BAQHf9tCUY5yqaw/company-background_10000/company-background_10000/0/1617214915869/wuhan_university_cover?e=2147483647&v=beta&t=NtqaghSuURwNLiENHlW-9_NLhLEc46tnx4JbG9FDoSg"
            },
            {
                "name": "Sun Yat-sen University",
                "city": "Guangzhou",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQAtwoCrpGOd94DX_ltox58beMlrtFMvISD7Q&s"
            },
            {
                "name": "Harbin Institute of Technology",
                "city": "Harbin",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6IsY_sU9PpHRMCM4c8nzfqyhkYVJuBUVTSA&s"
            },
            {
                "name": "Tongji University",
                "city": "Shanghai",
                "categories": ["Architecture & Planning", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyVibrh_InxiB8asTpHKj7Sv3xzANj00D2dg&s"
            },
            {
                "name": "Xi'an Jiaotong University",
                "city": "Xi'an",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6wZkdk9X-FHap5RBM2P9z-1FUyyiBDbtUdQ&s"
            },
            {
                "name": "Renmin University of China",
                "city": "Beijing",
                "categories": ["Law & Political Studies", "Business & Economics", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWfx2ndixl7Lx1p3ER7cCy670QEG3CaKQuCA&s"
            },
            {
                "name": "Beijing Normal University",
                "city": "Beijing",
                "categories": ["Education", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQH9hxfuhuxq6qdOrISsOEbGu5BzxU3cOOSlQ&s"
            },
            {
                "name": "China Agricultural University",
                "city": "Beijing",
                "categories": ["Agriculture & Life Sciences", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNnkdSEITpZrCQfPOiVPDXRxx5WwjjEWLCHA&s"
            }
        ], "Japan": [
            {
                "name": "University of Tokyo",
                "city": "Tokyo",
                "categories": ["Natural & Applied Sciences", "Law & Political Studies", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUhocfot3y9Sw5aQzc4-SfhkMuy68bbZyV4Q&s"
            },
            {
                "name": "Kyoto University",
                "city": "Kyoto",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxkvhMymXDJhPoN97czxiyIcBOWX6airKcBA&s"
            },
            {
                "name": "University of Osaka",
                "city": "Osaka",
                "categories": ["Health & Medicine", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQueOvNTox4M7RT8PQSoMf79pgKZpI_3pB2uw&s5"
            },
            {
                "name": "Tohoku University",
                "city": "Sendai",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjyRrp-T-NGj1atltUTXyhjyP4q9IZ1fdNWw&s"
            },
            {
                "name": "Nagoya University",
                "city": "Nagoya",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS86V2K74FC62FW_msPa1cY4QJEGViA6U7sGg&s"
            },
            {
                "name": "Hokkaido University",
                "city": "Sapporo",
                "categories": ["Agriculture & Life Sciences", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRmZF0zHuRUxId4uGjA87BIyAtbRMeTYECiZw&s"
            },
            {
                "name": "Kyushu University",
                "city": "Fukuoka",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyZnS54eF10mBiDtjVzQJCf9l4jaJInOydow&s"
            },
            {
                "name": "Waseda University",
                "city": "Tokyo",
                "categories": ["Business & Economics", "Law & Political Studies", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTq_pY3x0W-CKAyIznaEFbSM4dgNI3q9i4-jw&s"
            },
            {
                "name": "Keio University",
                "city": "Tokyo",
                "categories": ["Business & Economics", "Health & Medicine", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAdmJ3dFj_5MxypVwsN4S7PbbhldgET71omQ&s"
            },
            {
                "name": "Tokyo Institute of Technology",
                "city": "Tokyo",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSY2_izZbpSYQYJaZHFi_6WUxb0dpef9-GSCg&s"
            },
            {
                "name": "University of Tsukuba",
                "city": "Tsukuba",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSa5f-YYP8iN5QxVnpGhDVKYZog-8OoCtIsw&s"
            },
            {
                "name": "Hiroshima University",
                "city": "Hiroshima",
                "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences"],
                "image": "https://www.hiroshima-u.ac.jp/system/files/145587/hiroshima-univ.png"
            },
            {
                "name": "Kobe University",
                "city": "Kobe",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5cZvnHPVMinD_VW4wIxjWLxFAaIfMhoNGRw&s"
            },
            {
                "name": "Tokyo Medical and Dental University",
                "city": "Tokyo",
                "categories": ["Health & Medicine"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ78ni_2Tuv-v9_wPN_pY28RA-TMeUKp8BYMw&s"
            },
            {
                "name": "Sophia University",
                "city": "Tokyo",
                "categories": ["Tourism & Languages", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv_C1xtLmooNrlUfDLLmdDJqPAoJ1x0SNuAA&s"
            }
        ], "South Korea": [
            {
                "name": "Seoul National University",
                "city": "Seoul",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering", "Law & Political Studies"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzHLH95ar8JcmWCv6IO-X6Tyw1Hx5E1TSXHA&s"
            },
            {
                "name": "Korea University",
                "city": "Seoul",
                "categories": ["Business & Economics", "Law & Political Studies", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2b6SdBYc3JkwMOIpv3nKnVaWioJ4eivzJbw&s"
            },
            {
                "name": "Yonsei University",
                "city": "Seoul",
                "categories": ["Health & Medicine", "Business & Economics", "Natural & Applied Sciences"],
                "image": "https://www.ciee.org/sites/default/files/styles/650h/public/blog/2025-03/yonsei-university.jpg?itok=xvASrVC4"
            },
            {
                "name": "KAIST",
                "city": "Daejeon",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKXF3asYfPStxa8nCTYgyiraXwmLSgJTcTdg&s"
            },
            {
                "name": "Pohang University of Science and Technology",
                "city": "Pohang",
                "categories": ["Technology & Engineering"],
                "image": "https://goat.celtgo.com/storage/uploads/universities_image/1728022660postech_new_building.jpg"
            },
            {
                "name": "Sungkyunkwan University",
                "city": "Suwon",
                "categories": ["Business & Economics", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcSrd_P6GLObI8ZcyjS_MOypMSyWANSBcVDQ&s"
            },
            {
                "name": "Hanyang University",
                "city": "Seoul",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5ntE3BUMhljp0kZKrIEoYHQOR6EhnFqifKQ&s"
            },
            {
                "name": "Ewha Womans University",
                "city": "Seoul",
                "categories": ["Arts, Design & Media", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQknG-1ZCautP_UgZaY6u4L4QPpm1XihqRHMw&s"
            },
            {
                "name": "Kyung Hee University",
                "city": "Seoul",
                "categories": ["Health & Medicine", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuneWPY5_5zYC7J03qFHk_raRwYeQBqQuCbw&s"
            },
            {
                "name": "Sogang University",
                "city": "Seoul",
                "categories": ["Business & Economics", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlQB21Yc7DW8arPqnz2cFQkEOFX98ojor4Jg&s"
            },
            {
                "name": "Pusan National University",
                "city": "Busan",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCgvb0D7Q3GdfDSnyzi35dVS30z8_Q8uYnow&s"
            },
            {
                "name": "Ajou University",
                "city": "Suwon",
                "categories": ["Technology & Engineering", "Health & Medicine"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx0D1-_uPn-DNwCBxlraF6VpXzFcF6u2qjIA&s"
            },
            {
                "name": "Chung-Ang University",
                "city": "Seoul",
                "categories": ["Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6UT3tpL9E4Bf-KJN2fOSsFol-SwjJxGdhgw&s"
            },
            {
                "name": "Dongguk University",
                "city": "Seoul",
                "categories": ["Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHY-iibS_n7wBpipU0XErygbt602OKAZc9gw&s"
            },
            {
                "name": "Sejong University",
                "city": "Seoul",
                "categories": ["Tourism & Languages", "Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV6acm8l3urpry8jMx6r5ZSw09c3BFBBewkQ&s"
            }
        ], "India": [
            {
                "name": "IIT Bombay",
                "city": "Mumbai",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCe3FTMpAKUfKR0qHa8-motIkYzIsTK_DMlw&s"
            },
            {
                "name": "IIT Delhi",
                "city": "New Delhi",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTkmCM-2o14EpsjmZBRUAa37Ua3Rt7GjpI7eg&s"
            },
            {
                "name": "IIT Madras",
                "city": "Chennai",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScDYUWC7aFCbwrDWoMqIPcU610Luhf5SjnLg&s"
            },
            {
                "name": "IIT Kanpur",
                "city": "Kanpur",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSCJfBP-ue2D372FtWRcLN5gBdgEAQU_slEw&s"
            },
            {
                "name": "IIT Kharagpur",
                "city": "Kharagpur",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0lXogzfNy9FoZCgWXnjTnKnY39HoCucI3-Q&s"
            },
            {
                "name": "Indian Institute of Science",
                "city": "Bangalore",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs56GWUUnvsQtGrT60mOajwpebdJ_J3AAw9w&s"
            },
            {
                "name": "Delhi University",
                "city": "Delhi",
                "categories": ["Humanities & Social Sciences", "Natural & Applied Sciences", "Law & Political Studies"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtzYs_Ggd2skGhH7BWHSsl4UAf0huzTQoKZA&s"
            },
            {
                "name": "Jawaharlal Nehru University",
                "city": "New Delhi",
                "categories": ["Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKUoShbZfNcPk4-YHxotPorhhJv_72zb4DTQ&s"
            },
            {
                "name": "Banaras Hindu University",
                "city": "Varanasi",
                "categories": ["Health & Medicine", "Humanities & Social Sciences", "Natural & Applied Sciences"],
                "image": "https://d2bpq0k0hmyes4.cloudfront.net/images/slider/slide-banner01.jpg"
            },
            {
                "name": "University of Mumbai",
                "city": "Mumbai",
                "categories": ["Business & Economics", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt1EEo1f-7yTxmQ3_oDzvlETxzoCN-KDytpw&s"
            },
            {
                "name": "Anna University",
                "city": "Chennai",
                "categories": ["Technology & Engineering"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkZd0VdljpugzgvUMm3u9avG8tZF-ysfiLoQ&s"
            },
            {
                "name": "Jadavpur University",
                "city": "Kolkata",
                "categories": ["Technology & Engineering", "Arts, Design & Media"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRUgoENdKsrVgMIMMX1vLF1bxZCdSCRNh11QA&s"
            },
            {
                "name": "University of Calcutta",
                "city": "Kolkata",
                "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5kQAi2l8LmzV-g_jpe4xaO5_vYaKjIxG_ow&s"
            },
            {
                "name": "Savitribai Phule Pune University",
                "city": "Pune",
                "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5j_rC2lVLcbL01HzNcftiSsro0WsTNZg32g&s"
            },
            {
                "name": "Indian Institute of Management Ahmedabad",
                "city": "Ahmedabad",
                "categories": ["Business & Economics"],
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRllHvzlTtM9-b41TS2oLFxC7S19O5aAl6E1A&s"
            }
        ]

    }, "America": {
        "United States": [
            {
                "name": "Harvard University",
                "city": "Cambridge",
                "image": "https://image-static.collegedunia.com/public/college_data/images/studyabroad/appImage/college_1090_29-15:00_o-HARVARD-UNIVERSITY-BUILDING-facebook.jpeg",
                "categories": ["Law & Political Studies", "Health & Medicine", "Humanities & Social Sciences"]
            },
            {
                "name": "Stanford University",
                "city": "Stanford",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9kLusoGCsICr2RV8w7FevQWHnv3wLmmBOww&s",
                "categories": ["Technology & Engineering", "Business & Economics"]
            },
            {
                "name": "Massachusetts Institute of Technology",
                "city": "Cambridge",
                "image": "https://news.mit.edu/sites/default/files/styles/news_article__image_gallery/public/images/201709/%2520Aerial-AboveSummit-Christopher%2520Harting_2.png?itok=dFHQI8zn",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            },
            {
                "name": "California Institute of Technology",
                "city": "Pasadena",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSco2K1UW9W5sfb50szE_I87S2PQJ_IyG1ERg&s",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"]
            },
            {
                "name": "University of California, Berkeley",
                "city": "Berkeley",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9elJFwI4KBUS-U6gnNCBkyQCsO2T4wkpC7g&s",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            },
            {
                "name": "University of California, Los Angeles",
                "city": "Los Angeles",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOVOTUJhr4e03Mx6nXF9aejSZZlcOGFvLdFg&s",
                "categories": ["Health & Medicine", "Arts, Design & Media"]
            },
            {
                "name": "University of Chicago",
                "city": "Chicago",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQasDPfMCYfmBhgcObg7OnVlX6JE9NKBR6Pdg&s",
                "categories": ["Business & Economics", "Law & Political Studies"]
            },
            {
                "name": "Columbia University",
                "city": "New York",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe8fMZ4_FAdDw1IjXEUIzAHwEdrRvAdX7Bxw&s",
                "categories": ["Law & Political Studies", "Arts, Design & Media"]
            },
            {
                "name": "Princeton University",
                "city": "Princeton",
                "image": "https://njbmagazine.com/wp-content/uploads/2020/07/Princeton_University-775x500.jpeg",
                "categories": ["Natural & Applied Sciences", "Humanities & Social Sciences"]
            },
            {
                "name": "Yale University",
                "city": "New Haven",
                "image": "https://admissions.yale.edu/sites/default/files/styles/flexslider_full/public/2010_05_10_19_03_37_central_campus_1.jpg?itok=1hVNjje6",
                "categories": ["Law & Political Studies", "Humanities & Social Sciences"]
            },
            {
                "name": "University of Pennsylvania",
                "city": "Philadelphia",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRo7mx2c7Ra2BfNLsOXUrhYOBQ0qhcxdU4jNA&s",
                "categories": ["Business & Economics", "Health & Medicine"]
            },
            {
                "name": "Cornell University",
                "city": "Ithaca",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGPQLy4IgekEkuKBmdSESy2OFfZbKr7zqsug&s",
                "categories": ["Technology & Engineering", "Agriculture & Life Sciences"]
            },
            {
                "name": "Johns Hopkins University",
                "city": "Baltimore",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuk0kgLE452ZQsR2mHRM_wUoMgd2_RDISpYQ&s",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"]
            },
            {
                "name": "Duke University",
                "city": "Durham",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1RdPMbP7275iATImzlTGJgXyLSKw3ByM4yw&s",
                "categories": ["Health & Medicine", "Law & Political Studies"]
            },
            {
                "name": "Northwestern University",
                "city": "Evanston",
                "image": "https://ascendnow.org/wp-content/uploads/2024/07/northwestern-university-campus.webp",
                "categories": ["Law & Political Studies", "Business & Economics"]
            },
            {
                "name": "University of Michigan",
                "city": "Ann Arbor",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeGFz1lQoE0WgflPySLEI0Ge0DsIRHrLcz3g&s",
                "categories": ["Technology & Engineering", "Health & Medicine"]
            },
            {
                "name": "University of Texas at Austin",
                "city": "Austin",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmQqRM7CPoeMR8krLztgTrKkGtx09dHvrCbw&s",
                "categories": ["Technology & Engineering", "Business & Economics"]
            },
            {
                "name": "University of Washington",
                "city": "Seattle",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZHE-E-65B99Ksnn9YnAk_VUL8giAkKgigRQ&s",
                "categories": ["Technology & Engineering", "Health & Medicine"]
            },
            {
                "name": "New York University",
                "city": "New York",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXajYd4VmiduyPy4V1mEXGxaoJwCJbsfg6uA&s",
                "categories": ["Arts, Design & Media", "Business & Economics"]
            },
            {
                "name": "University of Southern California",
                "city": "Los Angeles",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTukyNF_nzkY0Bbm4qV_mlNywH3XVIdBleUkA&s",
                "categories": ["Arts, Design & Media", "Technology & Engineering"]
            },
            {
                "name": "Carnegie Mellon University",
                "city": "Pittsburgh",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiNLc-XnWm4qOvfETEDFRHlko7ObB9umUnkg&s",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            }
        ], "Canada": [
            {
                "name": "University of Toronto",
                "city": "Toronto",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKSclTgu0IoK-yKnzuVfbX-q50yZSi1Bp7MA&s",
                "categories": ["Health & Medicine", "Technology & Engineering"]
            },
            {
                "name": "University of British Columbia",
                "city": "Vancouver",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmAY9jhbjNVLv3o3BaLFev2exFQDgq8taRRA&s",
                "categories": ["Natural & Applied Sciences", "Technology & Engineering"]
            },
            {
                "name": "McGill University",
                "city": "Montreal",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyDjeJ7HfYFpjoJDdw_N_VcXHEBU_-sDstdQ&s",
                "categories": ["Health & Medicine", "Humanities & Social Sciences"]
            },
            {
                "name": "University of Alberta",
                "city": "Edmonton",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuwYj1aBgf3YVfeBKx1hNFFB4Sgd9GOIbcLw&s",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            },
            {
                "name": "University of Waterloo",
                "city": "Waterloo",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDj9e2YxUAWEDnlQmO6dEkWzPrCQt9BmUaSA&s",
                "categories": ["Technology & Engineering"]
            },
            {
                "name": "McMaster University",
                "city": "Hamilton",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQRAr9y-e8vmkwAcA_sj6XbkR1iliWjSThhKQ&s",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"]
            },
            {
                "name": "University of Calgary",
                "city": "Calgary",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmjB8p0ZsKfagUCeUw9hLWJmAXKqBcZCCgwg&s",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            },
            {
                "name": "Western University",
                "city": "London",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS--6glWLNiwqfRMmNMhur7LXEdGfbjg0xb1A&s",
                "categories": ["Business & Economics", "Law & Political Studies"]
            },
            {
                "name": "Queen's University at Kingston",
                "city": "Kingston",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSdYCEwyoTXG12INvkb6IQoWdRbc1UR4UKTg&s",
                "categories": ["Law & Political Studies", "Humanities & Social Sciences"]
            },
            {
                "name": "Simon Fraser University",
                "city": "Burnaby",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsxP3s0L9YgvVzmBmE5cpPm-veswMGUdkisw&s",
                "categories": ["Technology & Engineering", "Natural & Applied Sciences"]
            },
            {
                "name": "University of Ottawa",
                "city": "Ottawa",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwqyOsLLXZ6KwbvZ8XPM68yohRaLlfJ_337A&s",
                "categories": ["Law & Political Studies", "Humanities & Social Sciences"]
            },
            {
                "name": "York University",
                "city": "Toronto",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBtVJtYyE3_vQZs1vVWp9u4t1EnXLH-QivlA&s",
                "categories": ["Business & Economics", "Arts, Design & Media"]
            },
            {
                "name": "Concordia University",
                "city": "Montreal",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg45nrvTFlCgAfuuDdskdBrMMLWAQ6F674cw&s",
                "categories": ["Technology & Engineering", "Arts, Design & Media"]
            },
            {
                "name": "Université de Montréal",
                "city": "Montreal",
                "image": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/10/58/52/9e/universite-de-montreal.jpg?w=900&h=500&s=1",
                "categories": ["Health & Medicine", "Natural & Applied Sciences"]
            },
            {
                "name": "University of Guelph",
                "city": "Guelph",
                "image": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtn8hPvO5ly89TD4GH5pRwWJYhByUC24_QQA&s",
                "categories": ["Agriculture & Life Sciences", "Natural & Applied Sciences"]
            }
        ], "Mexico": [
            { "name": "Universidad Nacional Autónoma de México", "city": "Mexico City", "categories": ["Science", "Technology"] },
            { "name": "Instituto Politécnico Nacional", "city": "Mexico City", "categories": ["Engineering", "Technology"] },
            { "name": "Tecnológico de Monterrey", "city": "Monterrey", "categories": ["Business", "Technology"] },
            { "name": "Universidad Autónoma Metropolitana", "city": "Mexico City", "categories": ["Science", "Arts"] },
            { "name": "Universidad de Guadalajara", "city": "Guadalajara", "categories": ["Arts", "Science"] },

            { "name": "Universidad Autónoma de Nuevo León", "city": "Monterrey", "categories": ["Engineering", "Medicine"] },
            { "name": "Benemérita Universidad Autónoma de Puebla", "city": "Puebla", "categories": ["Arts", "Science"] },
            { "name": "Universidad Autónoma del Estado de México", "city": "Toluca", "categories": ["Law", "Arts"] },
            { "name": "Universidad Iberoamericana", "city": "Mexico City", "categories": ["Business", "Arts"] },
            { "name": "Universidad Anáhuac México", "city": "Mexico City", "categories": ["Business", "Law"] },

            { "name": "Universidad Autónoma de San Luis Potosí", "city": "San Luis Potosí", "categories": ["Engineering", "Science"] },
            { "name": "Universidad Autónoma de Querétaro", "city": "Querétaro", "categories": ["Science", "Engineering"] },
            { "name": "Universidad Autónoma de Yucatán", "city": "Mérida", "categories": ["Medicine", "Science"] },
            { "name": "Universidad Autónoma de Baja California", "city": "Tijuana", "categories": ["Engineering", "Science"] },
            { "name": "Universidad Autónoma de Sinaloa", "city": "Culiacán", "categories": ["Arts", "Science"] },

            { "name": "Universidad Autónoma de Tamaulipas", "city": "Ciudad Victoria", "categories": ["Engineering", "Science"] },
            { "name": "Universidad Autónoma de Chihuahua", "city": "Chihuahua", "categories": ["Science", "Arts"] },
            { "name": "Universidad Autónoma de Coahuila", "city": "Saltillo", "categories": ["Law", "Arts"] },
            { "name": "Universidad Autónoma de Guerrero", "city": "Chilpancingo", "categories": ["Arts", "Science"] },
            { "name": "Universidad Autónoma de Hidalgo", "city": "Pachuca", "categories": ["Engineering", "Technology"] },

            { "name": "Universidad Autónoma de Morelos", "city": "Cuernavaca", "categories": ["Science", "Arts"] },
            { "name": "Universidad Autónoma de Nayarit", "city": "Tepic", "categories": ["Arts", "Science"] },
            { "name": "Universidad Autónoma de Oaxaca", "city": "Oaxaca", "categories": ["Arts", "Law"] },
            { "name": "Universidad Autónoma de Quintana Roo", "city": "Chetumal", "categories": ["Tourism", "Business"] },
            { "name": "Universidad Autónoma de Zacatecas", "city": "Zacatecas", "categories": ["Arts", "Science"] },

            { "name": "Universidad de las Américas Puebla", "city": "Cholula", "categories": ["Business", "Technology"] },
            { "name": "Universidad Panamericana", "city": "Mexico City", "categories": ["Law", "Business"] },
            { "name": "Universidad del Valle de México", "city": "Mexico City", "categories": ["Business", "Technology"] },
            { "name": "Universidad La Salle", "city": "Mexico City", "categories": ["Arts", "Business"] }
        ], "Brazil": [
            { "name": "Universidade de São Paulo", "city": "São Paulo", "categories": ["Science", "Technology"] },
            { "name": "Universidade Estadual de Campinas", "city": "Campinas", "categories": ["Engineering", "Science"] },
            { "name": "Universidade Federal do Rio de Janeiro", "city": "Rio de Janeiro", "categories": ["Engineering", "Science"] },
            { "name": "Universidade Federal de Minas Gerais", "city": "Belo Horizonte", "categories": ["Science", "Technology"] },
            { "name": "Universidade Federal do Rio Grande do Sul", "city": "Porto Alegre", "categories": ["Engineering", "Science"] },

            { "name": "Universidade Federal de São Paulo", "city": "São Paulo", "categories": ["Medicine", "Science"] },
            { "name": "Universidade Estadual Paulista", "city": "São Paulo", "categories": ["Science", "Arts"] },
            { "name": "Universidade Federal de Santa Catarina", "city": "Florianópolis", "categories": ["Engineering", "Technology"] },
            { "name": "Universidade Federal do Paraná", "city": "Curitiba", "categories": ["Science", "Law"] },
            { "name": "Universidade de Brasília", "city": "Brasília", "categories": ["Law", "Science"] },

            { "name": "Universidade Federal da Bahia", "city": "Salvador", "categories": ["Arts", "Science"] },
            { "name": "Universidade Federal de Pernambuco", "city": "Recife", "categories": ["Engineering", "Technology"] },
            { "name": "Universidade Federal do Ceará", "city": "Fortaleza", "categories": ["Engineering", "Science"] },
            { "name": "Universidade Federal do Rio Grande do Norte", "city": "Natal", "categories": ["Science", "Technology"] },
            { "name": "Universidade Federal do Pará", "city": "Belém", "categories": ["Science", "Arts"] },

            { "name": "Universidade Federal de Goiás", "city": "Goiânia", "categories": ["Science", "Engineering"] },
            { "name": "Universidade Federal de Mato Grosso", "city": "Cuiabá", "categories": ["Science", "Agriculture"] },
            { "name": "Universidade Federal de Mato Grosso do Sul", "city": "Campo Grande", "categories": ["Science", "Engineering"] },
            { "name": "Universidade Federal de Alagoas", "city": "Maceió", "categories": ["Arts", "Science"] },
            { "name": "Universidade Federal do Maranhão", "city": "São Luís", "categories": ["Science", "Arts"] },

            { "name": "Universidade Federal do Piauí", "city": "Teresina", "categories": ["Science", "Law"] },
            { "name": "Universidade Federal de Sergipe", "city": "Aracaju", "categories": ["Science", "Technology"] },
            { "name": "Universidade Federal de Rondônia", "city": "Porto Velho", "categories": ["Science", "Education"] },
            { "name": "Universidade Federal do Acre", "city": "Rio Branco", "categories": ["Science", "Arts"] },
            { "name": "Universidade Federal do Amapá", "city": "Macapá", "categories": ["Science", "Arts"] },

            { "name": "Pontifícia Universidade Católica do Rio de Janeiro", "city": "Rio de Janeiro", "categories": ["Business", "Engineering"] },
            { "name": "Pontifícia Universidade Católica de São Paulo", "city": "São Paulo", "categories": ["Law", "Arts"] },
            { "name": "Universidade Presbiteriana Mackenzie", "city": "São Paulo", "categories": ["Business", "Engineering"] },
            { "name": "Fundação Getulio Vargas", "city": "São Paulo", "categories": ["Business", "Economics"] }
        ]
    }, "Europe": {
        "France": [
            { "name": "Sorbonne University", "city": "Paris", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "École Polytechnique", "city": "Palaiseau", "categories": ["Engineering", "Technology"] },
            { "name": "Université Paris-Saclay", "city": "Paris", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Université PSL (Paris Sciences et Lettres)", "city": "Paris", "categories": ["Arts", "Science"] },
            { "name": "Université Grenoble Alpes", "city": "Grenoble", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Université de Lyon", "city": "Lyon", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "Université de Strasbourg", "city": "Strasbourg", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Université de Bordeaux", "city": "Bordeaux", "categories": ["Science", "Medicine", "Technology"] },
            { "name": "Université de Lille", "city": "Lille", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Université de Nantes", "city": "Nantes", "categories": ["Science", "Technology"] },
            { "name": "Université de Montpellier", "city": "Montpellier", "categories": ["Science", "Medicine"] },
            { "name": "Université de Rennes 1", "city": "Rennes", "categories": ["Science", "Engineering"] },
            { "name": "Université de Caen Normandie", "city": "Caen", "categories": ["Science", "Arts"] },
            { "name": "Université de Tours", "city": "Tours", "categories": ["Science", "Arts"] },
            { "name": "Université de Lorraine", "city": "Nancy", "categories": ["Science", "Engineering"] },
            { "name": "Université de Poitiers", "city": "Poitiers", "categories": ["Science", "Arts"] },
            { "name": "Université de Nice Sophia Antipolis", "city": "Nice", "categories": ["Science", "Arts", "Technology"] },
            { "name": "Université de Dijon (Bourgogne)", "city": "Dijon", "categories": ["Science", "Engineering"] },
            { "name": "Université d’Avignon", "city": "Avignon", "categories": ["Arts", "Humanities"] },
            { "name": "Université de Perpignan Via Domitia", "city": "Perpignan", "categories": ["Science", "Arts"] },
            { "name": "Université de Limoges", "city": "Limoges", "categories": ["Science", "Medicine"] },
            { "name": "Université de Reims Champagne-Ardenne", "city": "Reims", "categories": ["Science", "Arts"] },
            { "name": "Université de Valenciennes", "city": "Valenciennes", "categories": ["Engineering", "Technology"] },
            { "name": "Université de Clermont Auvergne", "city": "Clermont-Ferrand", "categories": ["Science", "Engineering"] },
            { "name": "Université de Bretagne Occidentale", "city": "Brest", "categories": ["Science", "Technology"] },
            { "name": "Université de Savoie Mont Blanc", "city": "Chambéry", "categories": ["Science", "Engineering"] },
            { "name": "Université d’Orléans", "city": "Orléans", "categories": ["Science", "Arts"] },
            { "name": "Université de Strasbourg - INSA", "city": "Strasbourg", "categories": ["Engineering", "Technology"] },
            { "name": "Université Paris 1 Panthéon-Sorbonne", "city": "Paris", "categories": ["Law", "Arts"] },
            { "name": "Université Paris 2 Panthéon-Assas", "city": "Paris", "categories": ["Law", "Business"] },
            { "name": "Université Paris 3 Sorbonne Nouvelle", "city": "Paris", "categories": ["Arts", "Humanities"] }
        ], "Germany": [
            { "name": "Ludwig Maximilian University of Munich (LMU)", "city": "Munich", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "Technical University of Munich (TUM)", "city": "Munich", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Heidelberg University", "city": "Heidelberg", "categories": ["Medicine", "Science", "Arts"] },
            { "name": "Humboldt University of Berlin", "city": "Berlin", "categories": ["Arts", "Science", "Law"] },
            { "name": "Freie Universität Berlin", "city": "Berlin", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "RWTH Aachen University", "city": "Aachen", "categories": ["Engineering", "Technology"] },
            { "name": "University of Freiburg", "city": "Freiburg", "categories": ["Science", "Arts"] },
            { "name": "University of Tübingen", "city": "Tübingen", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Göttingen", "city": "Göttingen", "categories": ["Science", "Engineering"] },
            { "name": "University of Mannheim", "city": "Mannheim", "categories": ["Business", "Economics", "Law"] },
            { "name": "University of Bonn", "city": "Bonn", "categories": ["Science", "Arts"] },
            { "name": "University of Hamburg", "city": "Hamburg", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Cologne", "city": "Cologne", "categories": ["Science", "Arts", "Economics"] },
            { "name": "University of Leipzig", "city": "Leipzig", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Technical University of Berlin", "city": "Berlin", "categories": ["Engineering", "Technology"] },
            { "name": "University of Münster", "city": "Münster", "categories": ["Science", "Arts"] },
            { "name": "University of Würzburg", "city": "Würzburg", "categories": ["Science", "Medicine"] },
            { "name": "University of Stuttgart", "city": "Stuttgart", "categories": ["Engineering", "Technology"] },
            { "name": "University of Erlangen-Nürnberg", "city": "Erlangen", "categories": ["Science", "Engineering"] },
            { "name": "University of Heidelberg - Mannheim Business School", "city": "Mannheim", "categories": ["Business", "Management"] },
            { "name": "University of Kiel", "city": "Kiel", "categories": ["Science", "Engineering"] },
            { "name": "University of Bayreuth", "city": "Bayreuth", "categories": ["Science", "Arts"] },
            { "name": "University of Jena (Friedrich Schiller University)", "city": "Jena", "categories": ["Science", "Arts"] },
            { "name": "University of Regensburg", "city": "Regensburg", "categories": ["Science", "Arts"] },
            { "name": "University of Dortmund (TU Dortmund)", "city": "Dortmund", "categories": ["Engineering", "Technology"] },
            { "name": "University of Hohenheim", "city": "Stuttgart", "categories": ["Agriculture", "Science"] },
            { "name": "University of Bamberg", "city": "Bamberg", "categories": ["Arts", "Humanities"] },
            { "name": "University of Duisburg-Essen", "city": "Duisburg", "categories": ["Science", "Engineering"] },
            { "name": "University of Potsdam", "city": "Potsdam", "categories": ["Science", "Arts"] },
            { "name": "Technical University of Dresden (TU Dresden)", "city": "Dresden", "categories": ["Engineering", "Technology", "Science"] }
        ], "Italy": [
            { "name": "University of Bologna", "city": "Bologna", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "Sapienza University of Rome", "city": "Rome", "categories": ["Arts", "Law", "Science"] },
            { "name": "University of Milan", "city": "Milan", "categories": ["Science", "Engineering", "Medicine"] },
            { "name": "University of Padua", "city": "Padua", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Pisa", "city": "Pisa", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Turin", "city": "Turin", "categories": ["Arts", "Science", "Law"] },
            { "name": "University of Florence", "city": "Florence", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "University of Naples Federico II", "city": "Naples", "categories": ["Science", "Engineering", "Medicine"] },
            { "name": "University of Rome Tor Vergata", "city": "Rome", "categories": ["Science", "Engineering", "Economics"] },
            { "name": "University of Siena", "city": "Siena", "categories": ["Law", "Arts", "Science"] },
            { "name": "University of Trento", "city": "Trento", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Verona", "city": "Verona", "categories": ["Science", "Arts", "Economics"] },
            { "name": "University of Bari", "city": "Bari", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Palermo", "city": "Palermo", "categories": ["Arts", "Science", "Law"] },
            { "name": "University of Pavia", "city": "Pavia", "categories": ["Medicine", "Science", "Arts"] },
            { "name": "University of Genoa", "city": "Genoa", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Salerno", "city": "Salerno", "categories": ["Science", "Engineering"] },
            { "name": "University of Catania", "city": "Catania", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "University of Perugia", "city": "Perugia", "categories": ["Arts", "Science", "Law"] },
            { "name": "University of Parma", "city": "Parma", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Modena and Reggio Emilia", "city": "Modena", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "University of Messina", "city": "Messina", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "University of Trieste", "city": "Trieste", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Cagliari", "city": "Cagliari", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Reggio Calabria (Mediterranea)", "city": "Reggio Calabria", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "University of L'Aquila", "city": "L'Aquila", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Udine", "city": "Udine", "categories": ["Science", "Arts", "Economics"] },
            { "name": "University of Messina - Faculty of Medicine", "city": "Messina", "categories": ["Medicine", "Science"] },
            { "name": "University of Calabria", "city": "Rende", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Bocconi University", "city": "Milan", "categories": ["Economics", "Business", "Law"] }
        ], "Spain": [
            { "name": "University of Barcelona", "city": "Barcelona", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "Complutense University of Madrid", "city": "Madrid", "categories": ["Arts", "Law", "Science"] },
            { "name": "Autonomous University of Madrid", "city": "Madrid", "categories": ["Science", "Engineering", "Economics"] },
            { "name": "University of Valencia", "city": "Valencia", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Granada", "city": "Granada", "categories": ["Arts", "Science", "Law"] },
            { "name": "University of Seville", "city": "Seville", "categories": ["Arts", "Science", "Engineering"] },
            { "name": "Pompeu Fabra University", "city": "Barcelona", "categories": ["Economics", "Science", "Arts"] },
            { "name": "Polytechnic University of Valencia", "city": "Valencia", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Zaragoza", "city": "Zaragoza", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Santiago de Compostela", "city": "Santiago de Compostela", "categories": ["Arts", "Science", "Law"] },
            { "name": "University of Oviedo", "city": "Oviedo", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Salamanca", "city": "Salamanca", "categories": ["Arts", "Law", "Science"] },
            { "name": "University of Murcia", "city": "Murcia", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Navarra", "city": "Pamplona", "categories": ["Medicine", "Business", "Law"] },
            { "name": "University of Alicante", "city": "Alicante", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Basque Country", "city": "Bilbao", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Carlos III University of Madrid", "city": "Madrid", "categories": ["Economics", "Engineering", "Science"] },
            { "name": "University of Cantabria", "city": "Santander", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Valladolid", "city": "Valladolid", "categories": ["Arts", "Science", "Law"] },
            { "name": "Polytechnic University of Catalonia", "city": "Barcelona", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Málaga", "city": "Málaga", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Jaén", "city": "Jaén", "categories": ["Arts", "Science", "Engineering"] },
            { "name": "University of Castilla-La Mancha", "city": "Toledo", "categories": ["Science", "Arts", "Law"] },
            { "name": "University of León", "city": "León", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Burgos", "city": "Burgos", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Cádiz", "city": "Cádiz", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Extremadura", "city": "Badajoz", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Girona", "city": "Girona", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of La Laguna", "city": "San Cristóbal de La Laguna", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "University of Cantabria - Faculty of Engineering", "city": "Santander", "categories": ["Engineering", "Science"] }
        ], "Netherlands": [
            { "name": "University of Amsterdam", "city": "Amsterdam", "categories": ["Arts", "Science", "Technology"] },
            { "name": "Delft University of Technology", "city": "Delft", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Leiden University", "city": "Leiden", "categories": ["Law", "Arts", "Science"] },
            { "name": "Utrecht University", "city": "Utrecht", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "Erasmus University Rotterdam", "city": "Rotterdam", "categories": ["Business", "Economics", "Medicine"] },
            { "name": "Wageningen University & Research", "city": "Wageningen", "categories": ["Agriculture", "Science", "Technology"] },
            { "name": "Maastricht University", "city": "Maastricht", "categories": ["Medicine", "Law", "Arts"] },
            { "name": "Vrije Universiteit Amsterdam", "city": "Amsterdam", "categories": ["Science", "Arts", "Business"] },
            { "name": "Groningen University", "city": "Groningen", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Radboud University", "city": "Nijmegen", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Tilburg University", "city": "Tilburg", "categories": ["Business", "Law", "Economics"] },
            { "name": "University of Twente", "city": "Enschede", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Hanze University of Applied Sciences", "city": "Groningen", "categories": ["Technology", "Business", "Arts"] },
            { "name": "Fontys University of Applied Sciences", "city": "Eindhoven", "categories": ["Engineering", "Business", "Arts"] },
            { "name": "Avans University of Applied Sciences", "city": "Breda", "categories": ["Business", "Engineering", "Arts"] },
            { "name": "The Hague University of Applied Sciences", "city": "The Hague", "categories": ["Law", "Business", "Technology"] },
            { "name": "Saxion University of Applied Sciences", "city": "Enschede", "categories": ["Technology", "Arts", "Science"] },
            { "name": "HAN University of Applied Sciences", "city": "Arnhem", "categories": ["Engineering", "Business", "Science"] },
            { "name": "Amsterdam University of Applied Sciences", "city": "Amsterdam", "categories": ["Business", "Arts", "Science"] },
            { "name": "Utrecht University of Applied Sciences", "city": "Utrecht", "categories": ["Technology", "Business", "Arts"] },
            { "name": "Inholland University of Applied Sciences", "city": "Haarlem", "categories": ["Science", "Business", "Arts"] },
            { "name": "Zuyd University of Applied Sciences", "city": "Maastricht", "categories": ["Arts", "Health Sciences", "Business"] },
            { "name": "Willem de Kooning Academy", "city": "Rotterdam", "categories": ["Arts", "Design", "Media"] },
            { "name": "Royal Academy of Art", "city": "The Hague", "categories": ["Arts", "Design"] },
            { "name": "Hogeschool van Amsterdam", "city": "Amsterdam", "categories": ["Business", "Arts", "Technology"] },
            { "name": "Amsterdam Fashion Institute", "city": "Amsterdam", "categories": ["Design", "Arts"] },
            { "name": "Conservatorium van Amsterdam", "city": "Amsterdam", "categories": ["Arts", "Music"] },
            { "name": "Leiden University College", "city": "Leiden", "categories": ["Arts", "Science", "Social Sciences"] },
            { "name": "Rotterdam University of Applied Sciences", "city": "Rotterdam", "categories": ["Business", "Engineering", "Arts"] },
            { "name": "TIAS School for Business and Society", "city": "Tilburg", "categories": ["Business", "Economics", "Management"] }
        ], "Belgium": [
            { "name": "KU Leuven", "city": "Leuven", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Université catholique de Louvain (UCLouvain)", "city": "Louvain-la-Neuve", "categories": ["Medicine", "Science", "Arts"] },
            { "name": "Ghent University", "city": "Ghent", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Université Libre de Bruxelles (ULB)", "city": "Brussels", "categories": ["Law", "Science", "Arts"] },
            { "name": "Vrije Universiteit Brussel (VUB)", "city": "Brussels", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Antwerp", "city": "Antwerp", "categories": ["Arts", "Science", "Business"] },
            { "name": "Université de Liège (ULiège)", "city": "Liège", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Hasselt University", "city": "Hasselt", "categories": ["Science", "Business", "Technology"] },
            { "name": "Université de Namur (UNamur)", "city": "Namur", "categories": ["Science", "Arts", "Law"] },
            { "name": "University of Mons (UMONS)", "city": "Mons", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Artevelde University of Applied Sciences", "city": "Ghent", "categories": ["Business", "Arts", "Technology"] },
            { "name": "Howest University of Applied Sciences", "city": "Kortrijk", "categories": ["Engineering", "Technology", "Design"] },
            { "name": "Thomas More University of Applied Sciences", "city": "Mechelen", "categories": ["Arts", "Business", "Science"] },
            { "name": "Karel de Grote University College", "city": "Antwerp", "categories": ["Arts", "Business", "Science"] },
            { "name": "UC Leuven-Limburg (UCLL)", "city": "Leuven", "categories": ["Science", "Arts", "Education"] },
            { "name": "University Colleges Leuven-Limburg (UCLL)", "city": "Leuven", "categories": ["Science", "Arts", "Business"] },
            { "name": "LUCA School of Arts", "city": "Brussels", "categories": ["Arts", "Design", "Music"] },
            { "name": "Vlerick Business School", "city": "Ghent", "categories": ["Business", "Management", "Finance"] },
            { "name": "Erasmushogeschool Brussel", "city": "Brussels", "categories": ["Arts", "Science", "Business"] },
            { "name": "School of Arts, University College Ghent", "city": "Ghent", "categories": ["Arts", "Design", "Music"] },
            { "name": "Université Saint-Louis - Bruxelles", "city": "Brussels", "categories": ["Law", "Arts", "Science"] },
            { "name": "Flemish Institute for Technological Research (VITO) University Programs", "city": "Mol", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Hasselt", "city": "Hasselt", "categories": ["Science", "Business", "Technology"] },
            { "name": "Sint-Lucas School of Architecture", "city": "Ghent", "categories": ["Architecture", "Design"] },
            { "name": "Antwerp Management School", "city": "Antwerp", "categories": ["Business", "Management", "Finance"] },
            { "name": "School of Arts Antwerp", "city": "Antwerp", "categories": ["Arts", "Design", "Music"] },
            { "name": "Lemmens Institute", "city": "Leuven", "categories": ["Music", "Arts"] },
            { "name": "Artesis Plantijn University College", "city": "Antwerp", "categories": ["Arts", "Science", "Business"] },
            { "name": "Odisee University of Applied Sciences", "city": "Brussels", "categories": ["Science", "Technology", "Arts"] },
            { "name": "PXL University College", "city": "Hasselt", "categories": ["Technology", "Science", "Business"] }
        ], "Austria": [
            { "name": "University of Vienna", "city": "Vienna", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "Vienna University of Technology (TU Wien)", "city": "Vienna", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Medical University of Vienna", "city": "Vienna", "categories": ["Medicine", "Health Sciences", "Science"] },
            { "name": "University of Graz", "city": "Graz", "categories": ["Science", "Arts", "Law"] },
            { "name": "Graz University of Technology (TU Graz)", "city": "Graz", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Innsbruck", "city": "Innsbruck", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Innsbruck Medical University", "city": "Innsbruck", "categories": ["Medicine", "Science"] },
            { "name": "University of Salzburg", "city": "Salzburg", "categories": ["Arts", "Science", "Law"] },
            { "name": "Mozarteum University Salzburg", "city": "Salzburg", "categories": ["Music", "Arts"] },
            { "name": "Johannes Kepler University Linz", "city": "Linz", "categories": ["Business", "Science", "Technology"] },
            { "name": "University of Applied Arts Vienna", "city": "Vienna", "categories": ["Arts", "Design"] },
            { "name": "Vienna University of Economics and Business (WU Wien)", "city": "Vienna", "categories": ["Business", "Economics", "Management"] },
            { "name": "University of Klagenfurt", "city": "Klagenfurt", "categories": ["Science", "Business", "Technology"] },
            { "name": "University of Leoben (Montanuniversität)", "city": "Leoben", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Medical University of Graz", "city": "Graz", "categories": ["Medicine", "Science"] },
            { "name": "University of Music and Performing Arts Vienna", "city": "Vienna", "categories": ["Music", "Arts", "Performance"] },
            { "name": "University of Veterinary Medicine Vienna", "city": "Vienna", "categories": ["Medicine", "Veterinary", "Science"] },
            { "name": "Anton Bruckner Private University", "city": "Linz", "categories": ["Music", "Arts"] },
            { "name": "FH Joanneum University of Applied Sciences", "city": "Graz", "categories": ["Technology", "Business", "Engineering"] },
            { "name": "IMC University of Applied Sciences Krems", "city": "Krems", "categories": ["Business", "Science", "Technology"] },
            { "name": "FH Kufstein Tirol University of Applied Sciences", "city": "Kufstein", "categories": ["Business", "Technology", "Engineering"] },
            { "name": "FH Wiener Neustadt", "city": "Wiener Neustadt", "categories": ["Engineering", "Science", "Business"] },
            { "name": "FH Technikum Wien", "city": "Vienna", "categories": ["Technology", "Engineering", "Science"] },
            { "name": "Danube University Krems", "city": "Krems", "categories": ["Business", "Science", "Law"] },
            { "name": "St. Pölten University of Applied Sciences", "city": "St. Pölten", "categories": ["Technology", "Business", "Arts"] },
            { "name": "Carinthia University of Applied Sciences", "city": "Klagenfurt", "categories": ["Technology", "Business", "Engineering"] },
            { "name": "Burgenland University of Applied Sciences", "city": "Eisenstadt", "categories": ["Business", "Technology", "Arts"] },
            { "name": "University of Music and Performing Arts Graz", "city": "Graz", "categories": ["Music", "Arts", "Performance"] },
            { "name": "Salzburg University of Applied Sciences", "city": "Salzburg", "categories": ["Technology", "Business", "Engineering"] },
            { "name": "FH Campus Wien", "city": "Vienna", "categories": ["Technology", "Business", "Engineering"] }
        ], "Sweden": [
            { "name": "Uppsala University", "city": "Uppsala", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Lund University", "city": "Lund", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Stockholm University", "city": "Stockholm", "categories": ["Science", "Arts", "Law"] },
            { "name": "KTH Royal Institute of Technology", "city": "Stockholm", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Chalmers University of Technology", "city": "Gothenburg", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Gothenburg", "city": "Gothenburg", "categories": ["Arts", "Science", "Business"] },
            { "name": "Linköping University", "city": "Linköping", "categories": ["Engineering", "Science", "Business"] },
            { "name": "Linnaeus University", "city": "Växjö", "categories": ["Science", "Arts", "Business"] },
            { "name": "Umeå University", "city": "Umeå", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Karlstad University", "city": "Karlstad", "categories": ["Science", "Arts", "Business"] },
            { "name": "Malmö University", "city": "Malmö", "categories": ["Arts", "Science", "Social Sciences"] },
            { "name": "Mid Sweden University", "city": "Sundsvall", "categories": ["Engineering", "Business", "Science"] },
            { "name": "Örebro University", "city": "Örebro", "categories": ["Science", "Arts", "Law"] },
            { "name": "Halmstad University", "city": "Halmstad", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Jönköping University", "city": "Jönköping", "categories": ["Business", "Engineering", "Science"] },
            { "name": "Södertörn University", "city": "Stockholm", "categories": ["Arts", "Humanities", "Social Sciences"] },
            { "name": "Blekinge Institute of Technology", "city": "Karlskrona", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Dalarna University", "city": "Falun", "categories": ["Science", "Arts", "Technology"] },
            { "name": "University of Borås", "city": "Borås", "categories": ["Business", "Engineering", "Textiles"] },
            { "name": "Luleå University of Technology", "city": "Luleå", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Skövde", "city": "Skövde", "categories": ["Science", "Technology", "Business"] },
            { "name": "Kristianstad University", "city": "Kristianstad", "categories": ["Science", "Arts", "Education"] },
            { "name": "University of Gävle", "city": "Gävle", "categories": ["Science", "Arts", "Business"] },
            { "name": "Mälardalen University", "city": "Västerås", "categories": ["Engineering", "Science", "Business"] },
            { "name": "University of Kalmar", "city": "Kalmar", "categories": ["Arts", "Science", "Education"] },
            { "name": "University of Växjö", "city": "Växjö", "categories": ["Arts", "Science", "Business"] },
            { "name": "Royal College of Music, Stockholm", "city": "Stockholm", "categories": ["Music", "Arts"] },
            { "name": "Karolinska Institutet", "city": "Stockholm", "categories": ["Medicine", "Science", "Health Sciences"] },
            { "name": "Swedish University of Agricultural Sciences (SLU)", "city": "Uppsala", "categories": ["Science", "Agriculture", "Biology"] },
            { "name": "Konstfack University College of Arts, Crafts and Design", "city": "Stockholm", "categories": ["Arts", "Design"] }
        ], "Norway": [
            { "name": "University of Oslo", "city": "Oslo", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Norwegian University of Science and Technology (NTNU)", "city": "Trondheim", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Bergen", "city": "Bergen", "categories": ["Science", "Arts", "Law"] },
            { "name": "University of Tromsø – The Arctic University of Norway", "city": "Tromsø", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "BI Norwegian Business School", "city": "Oslo", "categories": ["Business", "Economics"] },
            { "name": "Norwegian School of Economics (NHH)", "city": "Bergen", "categories": ["Economics", "Business"] },
            { "name": "Norwegian School of Sport Sciences", "city": "Oslo", "categories": ["Health Sciences", "Sports"] },
            { "name": "Norwegian University of Life Sciences (NMBU)", "city": "Ås", "categories": ["Science", "Agriculture", "Engineering"] },
            { "name": "Oslo Metropolitan University", "city": "Oslo", "categories": ["Arts", "Science", "Education"] },
            { "name": "University College of Southeast Norway", "city": "Bø", "categories": ["Science", "Education", "Arts"] },
            { "name": "Norwegian School of Theology (MF)", "city": "Oslo", "categories": ["Theology", "Arts"] },
            { "name": "Western Norway University of Applied Sciences", "city": "Bergen", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Nord University", "city": "Bodø", "categories": ["Science", "Business", "Arts"] },
            { "name": "University of Agder", "city": "Grimstad", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Volda University College", "city": "Volda", "categories": ["Arts", "Education"] },
            { "name": "Molde University College", "city": "Molde", "categories": ["Business", "Engineering"] },
            { "name": "Sør-Trøndelag University College", "city": "Trondheim", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Bergen National Academy of the Arts", "city": "Bergen", "categories": ["Arts", "Design", "Music"] },
            { "name": "Norwegian Academy of Music", "city": "Oslo", "categories": ["Music", "Arts"] },
            { "name": "Oslo School of Architecture and Design (AHO)", "city": "Oslo", "categories": ["Architecture", "Design"] },
            { "name": "Høgskolen i Innlandet", "city": "Hamar", "categories": ["Science", "Education", "Arts"] },
            { "name": "Høgskulen på Vestlandet", "city": "Bergen", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Høgskolen i Østfold", "city": "Fredrikstad", "categories": ["Education", "Arts", "Business"] },
            { "name": "Høgskolen i Molde", "city": "Molde", "categories": ["Business", "Engineering"] },
            { "name": "Høgskolen i Sørøst-Norge", "city": "Kongsberg", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Høgskolen i Viken", "city": "Drammen", "categories": ["Education", "Arts", "Science"] },
            { "name": "Arctic University of Norway – UiT", "city": "Tromsø", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Norwegian Police University College", "city": "Oslo", "categories": ["Law", "Security"] },
            { "name": "Norwegian School of Economics and Business Administration", "city": "Bergen", "categories": ["Business", "Economics"] },
            { "name": "Norwegian Academy of Ballet", "city": "Oslo", "categories": ["Arts", "Dance"] }
        ], "Denmark": [
            { "name": "University of Copenhagen", "city": "Copenhagen", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Aarhus University", "city": "Aarhus", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Technical University of Denmark (DTU)", "city": "Lyngby", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Copenhagen Business School (CBS)", "city": "Copenhagen", "categories": ["Business", "Economics", "Management"] },
            { "name": "Aalborg University", "city": "Aalborg", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Roskilde University", "city": "Roskilde", "categories": ["Arts", "Science", "Social Sciences"] },
            { "name": "University of Southern Denmark (SDU)", "city": "Odense", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "IT University of Copenhagen", "city": "Copenhagen", "categories": ["Technology", "IT", "Science"] },
            { "name": "Aarhus School of Architecture", "city": "Aarhus", "categories": ["Architecture", "Design"] },
            { "name": "Royal Danish Academy of Fine Arts", "city": "Copenhagen", "categories": ["Arts", "Design"] },
            { "name": "Danish School of Media and Journalism", "city": "Aarhus", "categories": ["Media", "Journalism", "Arts"] },
            { "name": "Danish National School of Performing Arts", "city": "Copenhagen", "categories": ["Arts", "Performing Arts"] },
            { "name": "Copenhagen School of Design and Technology (KEA)", "city": "Copenhagen", "categories": ["Design", "Technology"] },
            { "name": "Aalborg School of Architecture", "city": "Aalborg", "categories": ["Architecture", "Design"] },
            { "name": "VIA University College", "city": "Aarhus", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Metropolitan University College", "city": "Copenhagen", "categories": ["Arts", "Education", "Health Sciences"] },
            { "name": "University College Absalon", "city": "Sorø", "categories": ["Education", "Science", "Arts"] },
            { "name": "University College Lillebælt", "city": "Odense", "categories": ["Science", "Education", "Arts"] },
            { "name": "University College Copenhagen", "city": "Copenhagen", "categories": ["Education", "Arts", "Health Sciences"] },
            { "name": "Aarhus Business School", "city": "Aarhus", "categories": ["Business", "Economics"] },
            { "name": "Royal Danish Academy of Music", "city": "Copenhagen", "categories": ["Music", "Arts"] },
            { "name": "Danish Institute for Study Abroad (DIS)", "city": "Copenhagen", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "Zealand Institute of Business and Technology (ZIBAT)", "city": "Copenhagen", "categories": ["Business", "Technology"] },
            { "name": "Roskilde Technical College", "city": "Roskilde", "categories": ["Engineering", "Technology"] },
            { "name": "Copenhagen School of Entrepreneurship", "city": "Copenhagen", "categories": ["Business", "Management"] },
            { "name": "Danish School of Education", "city": "Aarhus", "categories": ["Education", "Arts", "Science"] },
            { "name": "Danish Technical University Extension", "city": "Lyngby", "categories": ["Technology", "Engineering"] },
            { "name": "Aalborg University Copenhagen", "city": "Copenhagen", "categories": ["Science", "Technology", "Business"] },
            { "name": "Copenhagen Hospitality College", "city": "Copenhagen", "categories": ["Business", "Hospitality"] },
            { "name": "Royal Danish Theatre School", "city": "Copenhagen", "categories": ["Arts", "Performing Arts"] }
        ], "Finland": [
            { "name": "University of Helsinki", "city": "Helsinki", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Aalto University", "city": "Espoo", "categories": ["Technology", "Engineering", "Design"] },
            { "name": "University of Turku", "city": "Turku", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Eastern Finland", "city": "Joensuu", "categories": ["Science", "Medicine", "Education"] },
            { "name": "University of Oulu", "city": "Oulu", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Tampere University", "city": "Tampere", "categories": ["Science", "Technology", "Arts"] },
            { "name": "Lappeenranta-Lahti University of Technology (LUT)", "city": "Lappeenranta", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Hanken School of Economics", "city": "Helsinki", "categories": ["Business", "Economics", "Management"] },
            { "name": "University of Jyväskylä", "city": "Jyväskylä", "categories": ["Science", "Education", "Arts"] },
            { "name": "University of Lapland", "city": "Rovaniemi", "categories": ["Arts", "Law", "Social Sciences"] },
            { "name": "Åbo Akademi University", "city": "Turku", "categories": ["Science", "Arts", "Technology"] },
            { "name": "Swinburne University of Technology Finland", "city": "Helsinki", "categories": ["Engineering", "Technology"] },
            { "name": "Tampere University of Applied Sciences", "city": "Tampere", "categories": ["Technology", "Engineering", "Business"] },
            { "name": "Haaga-Helia University of Applied Sciences", "city": "Helsinki", "categories": ["Business", "Technology", "Arts"] },
            { "name": "Metropolia University of Applied Sciences", "city": "Helsinki", "categories": ["Technology", "Engineering", "Design"] },
            { "name": "Laurea University of Applied Sciences", "city": "Vantaa", "categories": ["Business", "Technology", "Arts"] },
            { "name": "Arcada University of Applied Sciences", "city": "Helsinki", "categories": ["Arts", "Technology", "Business"] },
            { "name": "Satakunta University of Applied Sciences", "city": "Pori", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Seinäjoki University of Applied Sciences", "city": "Seinäjoki", "categories": ["Technology", "Engineering", "Business"] },
            { "name": "Karelia University of Applied Sciences", "city": "Joensuu", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Savonia University of Applied Sciences", "city": "Kuopio", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Centria University of Applied Sciences", "city": "Kokkola", "categories": ["Technology", "Business", "Engineering"] },
            { "name": "Turku University of Applied Sciences", "city": "Turku", "categories": ["Technology", "Science", "Arts"] },
            { "name": "Vaasa University of Applied Sciences", "city": "Vaasa", "categories": ["Business", "Technology", "Engineering"] },
            { "name": "Lapland University of Applied Sciences", "city": "Rovaniemi", "categories": ["Arts", "Engineering", "Technology"] },
            { "name": "Häme University of Applied Sciences", "city": "Hämeenlinna", "categories": ["Science", "Engineering", "Business"] },
            { "name": "Humak University of Applied Sciences", "city": "Helsinki", "categories": ["Arts", "Education", "Social Sciences"] },
            { "name": "Novia University of Applied Sciences", "city": "Vaasa", "categories": ["Science", "Technology", "Business"] },
            { "name": "Kajaani University of Applied Sciences", "city": "Kajaani", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Diakonia University of Applied Sciences", "city": "Helsinki", "categories": ["Social Sciences", "Arts", "Education"] },
            { "name": "Ålands Högskola (Åland University of Applied Sciences)", "city": "Mariehamn", "categories": ["Science", "Technology", "Arts"] }
        ], "Poland": [
            { "name": "University of Warsaw", "city": "Warsaw", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Warsaw University of Technology", "city": "Warsaw", "categories": ["Engineering", "Technology"] },
            { "name": "Jagiellonian University", "city": "Kraków", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "AGH University of Science and Technology", "city": "Kraków", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Adam Mickiewicz University", "city": "Poznań", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "Poznań University of Technology", "city": "Poznań", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Wrocław", "city": "Wrocław", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Wrocław University of Science and Technology", "city": "Wrocław", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Gdańsk University of Technology", "city": "Gdańsk", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Gdańsk", "city": "Gdańsk", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Nicolaus Copernicus University", "city": "Toruń", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Lodz University of Technology", "city": "Łódź", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Łódź", "city": "Łódź", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Silesian University of Technology", "city": "Gliwice", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Silesia", "city": "Katowice", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "University of Economics in Katowice", "city": "Katowice", "categories": ["Business", "Economics", "Management"] },
            { "name": "University of Szczecin", "city": "Szczecin", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "West Pomeranian University of Technology", "city": "Szczecin", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Maria Curie-Skłodowska University", "city": "Lublin", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Lublin University of Technology", "city": "Lublin", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Opole", "city": "Opole", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Opole University of Technology", "city": "Opole", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Rzeszów University of Technology", "city": "Rzeszów", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Rzeszów", "city": "Rzeszów", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Białystok University of Technology", "city": "Białystok", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Białystok", "city": "Białystok", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Kraków University of Economics", "city": "Kraków", "categories": ["Business", "Economics", "Management"] },
            { "name": "Gdynia Maritime University", "city": "Gdynia", "categories": ["Engineering", "Technology", "Maritime"] },
            { "name": "Kazimierz Wielki University", "city": "Bydgoszcz", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Bydgoszcz University of Science and Technology", "city": "Bydgoszcz", "categories": ["Engineering", "Technology", "Science"] }
        ], "Czech Republic": [
            { "name": "Charles University", "city": "Prague", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Czech Technical University in Prague", "city": "Prague", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Economics, Prague", "city": "Prague", "categories": ["Business", "Economics", "Management"] },
            { "name": "Czech University of Life Sciences Prague", "city": "Prague", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "Masaryk University", "city": "Brno", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Brno University of Technology", "city": "Brno", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Mendel University", "city": "Brno", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "University of Veterinary and Pharmaceutical Sciences Brno", "city": "Brno", "categories": ["Medicine", "Science", "Pharmacy"] },
            { "name": "Palacký University", "city": "Olomouc", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Ostrava", "city": "Ostrava", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Technical University of Ostrava", "city": "Ostrava", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of West Bohemia", "city": "Plzeň", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Tomas Bata University in Zlín", "city": "Zlín", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Jan Evangelista Purkyně University", "city": "Ústí nad Labem", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "University of Hradec Králové", "city": "Hradec Králové", "categories": ["Science", "Arts", "Education"] },
            { "name": "University of Pardubice", "city": "Pardubice", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Silesian University in Opava", "city": "Opava", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Institute of Chemical Technology", "city": "Prague", "categories": ["Science", "Technology", "Engineering"] },
            { "name": "University of South Bohemia", "city": "České Budějovice", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Technical University of Liberec", "city": "Liberec", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Finance and Administration", "city": "Prague", "categories": ["Business", "Economics", "Management"] },
            { "name": "Anglo-American University", "city": "Prague", "categories": ["Business", "Arts", "International Relations"] },
            { "name": "University of Economics and Management", "city": "Prague", "categories": ["Business", "Economics", "Management"] },
            { "name": "Metropolitan University Prague", "city": "Prague", "categories": ["Arts", "Social Sciences", "Business"] },
            { "name": "University of Applied Sciences, Prague", "city": "Prague", "categories": ["Engineering", "Technology", "Business"] },
            { "name": "Czech University of Life Sciences", "city": "Prague", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "University of Chemistry and Technology", "city": "Prague", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Arts in Prague", "city": "Prague", "categories": ["Arts", "Design", "Humanities"] },
            { "name": "Prague University of Economics", "city": "Prague", "categories": ["Business", "Economics", "Management"] },
            { "name": "Czech Technical University of Prague – Faculty of Transportation Sciences", "city": "Prague", "categories": ["Engineering", "Technology", "Science"] }
        ], "Hungary": [
            { "name": "Eötvös Loránd University", "city": "Budapest", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Budapest University of Technology and Economics", "city": "Budapest", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Corvinus University of Budapest", "city": "Budapest", "categories": ["Business", "Economics", "Management"] },
            { "name": "Semmelweis University", "city": "Budapest", "categories": ["Medicine", "Science", "Health Sciences"] },
            { "name": "Central European University", "city": "Budapest", "categories": ["Arts", "Social Sciences", "Law"] },
            { "name": "University of Debrecen", "city": "Debrecen", "categories": ["Science", "Medicine", "Engineering"] },
            { "name": "University of Szeged", "city": "Szeged", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Pécs", "city": "Pécs", "categories": ["Arts", "Science", "Medicine"] },
            { "name": "University of Miskolc", "city": "Miskolc", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Szent István University", "city": "Gödöllő", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "Budapest Metropolitan University", "city": "Budapest", "categories": ["Arts", "Design", "Business"] },
            { "name": "Hungarian University of Fine Arts", "city": "Budapest", "categories": ["Arts", "Design", "Humanities"] },
            { "name": "Liszt Ferenc Academy of Music", "city": "Budapest", "categories": ["Arts", "Music", "Performance"] },
            { "name": "Moholy-Nagy University of Art and Design", "city": "Budapest", "categories": ["Arts", "Design", "Technology"] },
            { "name": "Óbuda University", "city": "Budapest", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of West Hungary", "city": "Sopron", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Veterinary Medicine Budapest", "city": "Budapest", "categories": ["Medicine", "Science", "Veterinary"] },
            { "name": "University of Kaposvár", "city": "Kaposvár", "categories": ["Agriculture", "Science", "Arts"] },
            { "name": "University of Dunaújváros", "city": "Dunaújváros", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Nyíregyháza", "city": "Nyíregyháza", "categories": ["Arts", "Science", "Education"] },
            { "name": "University of Sopron", "city": "Sopron", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Óbuda – Faculty of Engineering", "city": "Budapest", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Pannonia", "city": "Veszprém", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Széchenyi István", "city": "Győr", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Károli Gáspár", "city": "Budapest", "categories": ["Arts", "Humanities", "Law"] },
            { "name": "University of Debrecen – Faculty of Medicine", "city": "Debrecen", "categories": ["Medicine", "Science", "Health Sciences"] },
            { "name": "University of Szeged – Faculty of Science and Informatics", "city": "Szeged", "categories": ["Science", "Technology", "Engineering"] },
            { "name": "University of Pécs – Faculty of Engineering and Information Technology", "city": "Pécs", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Miskolc – Faculty of Mechanical Engineering", "city": "Miskolc", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Debrecen – Faculty of Agriculture", "city": "Debrecen", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "University of Szeged – Faculty of Medicine", "city": "Szeged", "categories": ["Medicine", "Science", "Health Sciences"] }
        ], "Portugal": [
            { "name": "University of Lisbon", "city": "Lisbon", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Porto", "city": "Porto", "categories": ["Science", "Technology", "Engineering"] },
            { "name": "University of Coimbra", "city": "Coimbra", "categories": ["Arts", "Law", "Science"] },
            { "name": "University of Minho", "city": "Braga", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Aveiro", "city": "Aveiro", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Évora", "city": "Évora", "categories": ["Arts", "Humanities", "Science"] },
            { "name": "University of Algarve", "city": "Faro", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Beira Interior", "city": "Covilhã", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "New University of Lisbon (Universidade NOVA)", "city": "Lisbon", "categories": ["Science", "Business", "Technology"] },
            { "name": "Católica Lisbon School of Business & Economics", "city": "Lisbon", "categories": ["Business", "Economics", "Management"] },
            { "name": "University of Madeira", "city": "Funchal", "categories": ["Arts", "Science", "Tourism"] },
            { "name": "ISCTE – University Institute of Lisbon", "city": "Lisbon", "categories": ["Business", "Social Sciences", "Economics"] },
            { "name": "University of Trás-os-Montes and Alto Douro (UTAD)", "city": "Vila Real", "categories": ["Science", "Engineering", "Agriculture"] },
            { "name": "Polytechnic Institute of Lisbon", "city": "Lisbon", "categories": ["Engineering", "Arts", "Technology"] },
            { "name": "Polytechnic Institute of Porto", "city": "Porto", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Polytechnic Institute of Coimbra", "city": "Coimbra", "categories": ["Science", "Arts", "Technology"] },
            { "name": "Polytechnic Institute of Setúbal", "city": "Setúbal", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Polytechnic Institute of Leiria", "city": "Leiria", "categories": ["Engineering", "Technology", "Arts"] },
            { "name": "Polytechnic Institute of Viseu", "city": "Viseu", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Polytechnic Institute of Bragança", "city": "Bragança", "categories": ["Science", "Engineering", "Agriculture"] },
            { "name": "Polytechnic Institute of Santarém", "city": "Santarém", "categories": ["Arts", "Science", "Technology"] },
            { "name": "University of Lisbon – Faculty of Sciences", "city": "Lisbon", "categories": ["Science", "Technology"] },
            { "name": "University of Porto – Faculty of Engineering", "city": "Porto", "categories": ["Engineering", "Technology"] },
            { "name": "University of Coimbra – Faculty of Sciences and Technology", "city": "Coimbra", "categories": ["Science", "Engineering"] },
            { "name": "University of Minho – School of Engineering", "city": "Braga", "categories": ["Engineering", "Technology"] },
            { "name": "University of Aveiro – Department of Electronics, Telecommunications and Informatics", "city": "Aveiro", "categories": ["Engineering", "Technology"] },
            { "name": "University of Évora – School of Social Sciences", "city": "Évora", "categories": ["Arts", "Social Sciences"] },
            { "name": "University of Algarve – School of Management, Hospitality and Tourism", "city": "Faro", "categories": ["Business", "Tourism", "Management"] },
            { "name": "University of Beira Interior – School of Engineering", "city": "Covilhã", "categories": ["Engineering", "Technology"] },
            { "name": "New University of Lisbon – Faculty of Sciences and Technology", "city": "Lisbon", "categories": ["Science", "Engineering", "Technology"] }
        ], "Greece": [
            { "name": "National and Kapodistrian University of Athens", "city": "Athens", "categories": ["Science", "Arts", "Law"] },
            { "name": "National Technical University of Athens", "city": "Athens", "categories": ["Engineering", "Technology"] },
            { "name": "Aristotle University of Thessaloniki", "city": "Thessaloniki", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Patras", "city": "Patras", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Crete", "city": "Heraklion", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "University of Ioannina", "city": "Ioannina", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Thessaly", "city": "Volos", "categories": ["Science", "Engineering", "Agriculture"] },
            { "name": "University of the Aegean", "city": "Lesvos", "categories": ["Arts", "Social Sciences", "Science"] },
            { "name": "University of Macedonia", "city": "Thessaloniki", "categories": ["Economics", "Business", "Social Sciences"] },
            { "name": "University of West Attica", "city": "Athens", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Athens University of Economics and Business", "city": "Athens", "categories": ["Economics", "Business", "Finance"] },
            { "name": "Hellenic Open University", "city": "Patras", "categories": ["Distance Learning", "Arts", "Business"] },
            { "name": "Democritus University of Thrace", "city": "Komotini", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Peloponnese", "city": "Tripoli", "categories": ["Arts", "Science", "Education"] },
            { "name": "University of Piraeus", "city": "Piraeus", "categories": ["Economics", "Business", "Technology"] },
            { "name": "University of Applied Sciences Western Greece", "city": "Patras", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Patras – Faculty of Engineering", "city": "Patras", "categories": ["Engineering", "Technology"] },
            { "name": "National Technical University of Athens – School of Mechanical Engineering", "city": "Athens", "categories": ["Engineering", "Technology"] },
            { "name": "National and Kapodistrian University of Athens – School of Science", "city": "Athens", "categories": ["Science", "Technology"] },
            { "name": "University of Crete – School of Science", "city": "Heraklion", "categories": ["Science", "Engineering"] },
            { "name": "Aristotle University of Thessaloniki – Faculty of Engineering", "city": "Thessaloniki", "categories": ["Engineering", "Technology"] },
            { "name": "University of Ioannina – School of Sciences", "city": "Ioannina", "categories": ["Science", "Engineering"] },
            { "name": "University of Thessaly – Faculty of Engineering", "city": "Volos", "categories": ["Engineering", "Technology"] },
            { "name": "University of Macedonia – School of Economics", "city": "Thessaloniki", "categories": ["Economics", "Business"] },
            { "name": "University of the Aegean – School of Social Sciences", "city": "Lesvos", "categories": ["Social Sciences", "Arts"] },
            { "name": "Athens University of Economics and Business – School of Business", "city": "Athens", "categories": ["Business", "Finance"] },
            { "name": "Democritus University of Thrace – Faculty of Engineering", "city": "Komotini", "categories": ["Engineering", "Science"] },
            { "name": "University of Peloponnese – School of Humanities", "city": "Tripoli", "categories": ["Arts", "Humanities"] },
            { "name": "University of Piraeus – School of Economics and Business", "city": "Piraeus", "categories": ["Economics", "Business"] },
            { "name": "University of West Attica – Faculty of Engineering", "city": "Athens", "categories": ["Engineering", "Technology"] }
        ], "Ireland": [
            { "name": "Trinity College Dublin", "city": "Dublin", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University College Dublin", "city": "Dublin", "categories": ["Science", "Business", "Engineering"] },
            { "name": "University College Cork", "city": "Cork", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "National University of Ireland, Galway", "city": "Galway", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "Dublin City University", "city": "Dublin", "categories": ["Engineering", "Technology", "Business"] },
            { "name": "Maynooth University", "city": "Maynooth", "categories": ["Science", "Arts", "Law"] },
            { "name": "Technological University Dublin", "city": "Dublin", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Munster Technological University", "city": "Cork", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Technological University of the Shannon", "city": "Limerick", "categories": ["Engineering", "Science", "Business"] },
            { "name": "Atlantic Technological University", "city": "Galway", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Royal College of Surgeons in Ireland", "city": "Dublin", "categories": ["Medicine", "Science"] },
            { "name": "Dublin Institute of Technology", "city": "Dublin", "categories": ["Engineering", "Technology", "Arts"] },
            { "name": "Institute of Technology Carlow", "city": "Carlow", "categories": ["Engineering", "Science", "Business"] },
            { "name": "Institute of Technology Sligo", "city": "Sligo", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Institute of Technology Tralee", "city": "Tralee", "categories": ["Engineering", "Business", "Science"] },
            { "name": "Limerick Institute of Technology", "city": "Limerick", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Letterkenny Institute of Technology", "city": "Letterkenny", "categories": ["Engineering", "Science", "Business"] },
            { "name": "Galway-Mayo Institute of Technology", "city": "Galway", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Cork Institute of Technology", "city": "Cork", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Waterford Institute of Technology", "city": "Waterford", "categories": ["Engineering", "Business", "Science"] },
            { "name": "Dundalk Institute of Technology", "city": "Dundalk", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "Griffith College Dublin", "city": "Dublin", "categories": ["Business", "Law", "Arts"] },
            { "name": "Griffith College Cork", "city": "Cork", "categories": ["Business", "Arts", "Law"] },
            { "name": "National College of Ireland", "city": "Dublin", "categories": ["Business", "IT", "Finance"] },
            { "name": "St. Angela’s College", "city": "Sligo", "categories": ["Arts", "Education", "Science"] },
            { "name": "Mary Immaculate College", "city": "Limerick", "categories": ["Arts", "Education", "Humanities"] },
            { "name": "Royal Irish Academy of Music", "city": "Dublin", "categories": ["Arts", "Music"] },
            { "name": "Technological University of the South East", "city": "Waterford", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Shannon College of Hotel Management", "city": "Shannon", "categories": ["Hospitality", "Business"] },
            { "name": "Dublin Business School", "city": "Dublin", "categories": ["Business", "Finance", "Law"] }
        ], "Switzerland": [
            { "name": "ETH Zurich", "city": "Zurich", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "University of Zurich", "city": "Zurich", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Geneva", "city": "Geneva", "categories": ["Science", "Arts", "Law"] },
            { "name": "EPFL – École Polytechnique Fédérale de Lausanne", "city": "Lausanne", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of Lausanne", "city": "Lausanne", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Bern", "city": "Bern", "categories": ["Science", "Law", "Medicine"] },
            { "name": "University of Basel", "city": "Basel", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of St. Gallen", "city": "St. Gallen", "categories": ["Business", "Economics", "Law"] },
            { "name": "University of Fribourg", "city": "Fribourg", "categories": ["Science", "Arts", "Law"] },
            { "name": "University of Neuchâtel", "city": "Neuchâtel", "categories": ["Science", "Law", "Arts"] },
            { "name": "Lucerne University of Applied Sciences and Arts", "city": "Lucerne", "categories": ["Engineering", "Arts", "Technology"] },
            { "name": "Zürcher Hochschule für Angewandte Wissenschaften (ZHAW)", "city": "Winterthur", "categories": ["Engineering", "Science", "Business"] },
            { "name": "Bern University of Applied Sciences", "city": "Bern", "categories": ["Engineering", "Technology", "Arts"] },
            { "name": "Haute école de santé Vaud", "city": "Lausanne", "categories": ["Medicine", "Health Sciences"] },
            { "name": "University of Applied Sciences Western Switzerland", "city": "Sion", "categories": ["Engineering", "Business", "Arts"] },
            { "name": "FHNW – University of Applied Sciences and Arts Northwestern Switzerland", "city": "Brugg", "categories": ["Engineering", "Technology", "Arts"] },
            { "name": "University of Applied Sciences of Eastern Switzerland", "city": "St. Gallen", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Applied Sciences and Arts of Southern Switzerland", "city": "Lugano", "categories": ["Engineering", "Arts", "Science"] },
            { "name": "Graduate Institute of International and Development Studies", "city": "Geneva", "categories": ["International Relations", "Economics", "Law"] },
            { "name": "Swiss Federal Institute of Sport Magglingen", "city": "Magglingen", "categories": ["Sports", "Health Sciences"] },
            { "name": "Ecole hôtelière de Lausanne", "city": "Lausanne", "categories": ["Hospitality", "Business"] },
            { "name": "Schweizerische Hochschule für Technik Rapperswil (HSR)", "city": "Rapperswil", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Swiss Federal Institute of Technology Zurich (ETHZ)", "city": "Zurich", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Geneva School of Business Administration", "city": "Geneva", "categories": ["Business", "Economics"] },
            { "name": "Zurich University of the Arts", "city": "Zurich", "categories": ["Arts", "Design", "Music"] },
            { "name": "Lucerne School of Business", "city": "Lucerne", "categories": ["Business", "Economics"] },
            { "name": "University of Applied Sciences and Arts Western Switzerland", "city": "Lausanne", "categories": ["Engineering", "Arts", "Business"] },
            { "name": "Hochschule Luzern – Technik & Architektur", "city": "Lucerne", "categories": ["Engineering", "Architecture", "Technology"] },
            { "name": "Zurich University of Applied Sciences (ZHAW) School of Engineering", "city": "Winterthur", "categories": ["Engineering", "Technology"] },
            { "name": "Swiss Hotel Management School", "city": "Montreux", "categories": ["Hospitality", "Business"] }
        ], "Slovakia": [
            { "name": "Comenius University in Bratislava", "city": "Bratislava", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "Slovak University of Technology in Bratislava", "city": "Bratislava", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Technical University of Košice", "city": "Košice", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Economics in Bratislava", "city": "Bratislava", "categories": ["Business", "Economics", "Finance"] },
            { "name": "Pavol Jozef Šafárik University", "city": "Košice", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Žilina", "city": "Žilina", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Matej Bel University", "city": "Banská Bystrica", "categories": ["Science", "Arts", "Economics"] },
            { "name": "Slovak University of Agriculture in Nitra", "city": "Nitra", "categories": ["Agriculture", "Science", "Engineering"] },
            { "name": "Academy of Fine Arts and Design in Bratislava", "city": "Bratislava", "categories": ["Arts", "Design", "Creative"] },
            { "name": "Catholic University in Ružomberok", "city": "Ružomberok", "categories": ["Arts", "Humanities", "Science"] },
            { "name": "University of Prešov", "city": "Prešov", "categories": ["Science", "Arts", "Education"] },
            { "name": "Academy of Performing Arts in Bratislava", "city": "Bratislava", "categories": ["Arts", "Performing Arts"] },
            { "name": "Slovak Medical University in Bratislava", "city": "Bratislava", "categories": ["Medicine", "Health Sciences"] },
            { "name": "University of Constantine the Philosopher in Nitra", "city": "Nitra", "categories": ["Science", "Arts", "Education"] },
            { "name": "Academy of Music and Performing Arts in Bratislava", "city": "Bratislava", "categories": ["Arts", "Music"] },
            { "name": "University of Veterinary Medicine and Pharmacy in Košice", "city": "Košice", "categories": ["Science", "Medicine", "Veterinary"] },
            { "name": "Slovak Technical University in Košice – Faculty of Electrical Engineering", "city": "Košice", "categories": ["Engineering", "Technology"] },
            { "name": "Slovak Technical University in Košice – Faculty of Mechanical Engineering", "city": "Košice", "categories": ["Engineering", "Science"] },
            { "name": "University of Economics in Bratislava – Faculty of Commerce", "city": "Bratislava", "categories": ["Business", "Economics"] },
            { "name": "University of Economics in Bratislava – Faculty of Finance and Accounting", "city": "Bratislava", "categories": ["Finance", "Economics"] },
            { "name": "University of Žilina – Faculty of Electrical Engineering and Information Technology", "city": "Žilina", "categories": ["Engineering", "Technology"] },
            { "name": "University of Žilina – Faculty of Mechanical Engineering", "city": "Žilina", "categories": ["Engineering", "Science"] },
            { "name": "Technical University of Košice – Faculty of Civil Engineering", "city": "Košice", "categories": ["Engineering", "Architecture"] },
            { "name": "Technical University of Košice – Faculty of Mechanical Engineering", "city": "Košice", "categories": ["Engineering", "Technology"] },
            { "name": "Pavol Jozef Šafárik University – Faculty of Science", "city": "Košice", "categories": ["Science"] },
            { "name": "Pavol Jozef Šafárik University – Faculty of Medicine", "city": "Košice", "categories": ["Medicine", "Health Sciences"] },
            { "name": "Comenius University – Faculty of Mathematics, Physics and Informatics", "city": "Bratislava", "categories": ["Science", "Technology"] },
            { "name": "Comenius University – Faculty of Medicine", "city": "Bratislava", "categories": ["Medicine", "Science"] },
            { "name": "Comenius University – Faculty of Arts", "city": "Bratislava", "categories": ["Arts", "Humanities"] },
            { "name": "Slovak Technical University in Bratislava – Faculty of Civil Engineering", "city": "Bratislava", "categories": ["Engineering", "Architecture"] }
        ], "Bulgaria": [
            { "name": "Sofia University St. Kliment Ohridski", "city": "Sofia", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Technical University of Sofia", "city": "Sofia", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "University of National and World Economy", "city": "Sofia", "categories": ["Economics", "Business", "Finance"] },
            { "name": "New Bulgarian University", "city": "Sofia", "categories": ["Arts", "Science", "Technology"] },
            { "name": "Medical University Sofia", "city": "Sofia", "categories": ["Medicine", "Health Sciences"] },
            { "name": "Plovdiv University Paisii Hilendarski", "city": "Plovdiv", "categories": ["Arts", "Science", "Education"] },
            { "name": "Technical University of Plovdiv", "city": "Plovdiv", "categories": ["Engineering", "Technology"] },
            { "name": "Medical University Plovdiv", "city": "Plovdiv", "categories": ["Medicine", "Health Sciences"] },
            { "name": "University of Architecture, Civil Engineering and Geodesy", "city": "Sofia", "categories": ["Engineering", "Architecture"] },
            { "name": "Varna University of Economics", "city": "Varna", "categories": ["Economics", "Business", "Finance"] },
            { "name": "Medical University Varna", "city": "Varna", "categories": ["Medicine", "Health Sciences"] },
            { "name": "Technical University of Varna", "city": "Varna", "categories": ["Engineering", "Technology"] },
            { "name": "Shumen University", "city": "Shumen", "categories": ["Arts", "Education", "Science"] },
            { "name": "South-West University Neofit Rilski", "city": "Blagoevgrad", "categories": ["Science", "Arts", "Education"] },
            { "name": "University of Veliko Tarnovo", "city": "Veliko Tarnovo", "categories": ["Arts", "Science", "Education"] },
            { "name": "Ruse University Angel Kanchev", "city": "Ruse", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Medical University Pleven", "city": "Pleven", "categories": ["Medicine", "Health Sciences"] },
            { "name": "Medical University Stara Zagora", "city": "Stara Zagora", "categories": ["Medicine", "Health Sciences"] },
            { "name": "University of Chemical Technology and Metallurgy", "city": "Sofia", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "National Academy for Theatre and Film Arts", "city": "Sofia", "categories": ["Arts", "Performing Arts"] },
            { "name": "National Sports Academy", "city": "Sofia", "categories": ["Sports", "Science"] },
            { "name": "Academy of Music, Dance and Fine Arts", "city": "Plovdiv", "categories": ["Arts", "Music", "Design"] },
            { "name": "University of Forestry", "city": "Sofia", "categories": ["Science", "Engineering", "Environment"] },
            { "name": "National Military University", "city": "Veliko Tarnovo", "categories": ["Military", "Engineering", "Science"] },
            { "name": "American University in Bulgaria", "city": "Blagoevgrad", "categories": ["Arts", "Science", "Business"] },
            { "name": "Faculty of Mathematics and Informatics – Sofia University", "city": "Sofia", "categories": ["Science", "Technology"] },
            { "name": "Faculty of Physics – Sofia University", "city": "Sofia", "categories": ["Science", "Engineering"] },
            { "name": "Faculty of Law – Sofia University", "city": "Sofia", "categories": ["Law", "Arts"] },
            { "name": "Faculty of Economics – Sofia University", "city": "Sofia", "categories": ["Economics", "Business"] },
            { "name": "Faculty of Philosophy – Sofia University", "city": "Sofia", "categories": ["Arts", "Humanities"] }
        ], "United Kingdom": [
            { "name": "University of Oxford", "city": "Oxford", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "University of Cambridge", "city": "Cambridge", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Imperial College London", "city": "London", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University College London (UCL)", "city": "London", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "London School of Economics and Political Science (LSE)", "city": "London", "categories": ["Economics", "Business", "Law"] },
            { "name": "University of Edinburgh", "city": "Edinburgh", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "King's College London", "city": "London", "categories": ["Science", "Arts", "Medicine"] },
            { "name": "University of Manchester", "city": "Manchester", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "University of Bristol", "city": "Bristol", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Glasgow", "city": "Glasgow", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Birmingham", "city": "Birmingham", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Warwick", "city": "Coventry", "categories": ["Science", "Arts", "Business"] },
            { "name": "University of Leeds", "city": "Leeds", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Sheffield", "city": "Sheffield", "categories": ["Engineering", "Science", "Arts"] },
            { "name": "University of Southampton", "city": "Southampton", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "University of Nottingham", "city": "Nottingham", "categories": ["Science", "Engineering", "Arts"] },
            { "name": "University of Liverpool", "city": "Liverpool", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Durham", "city": "Durham", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "University of Exeter", "city": "Exeter", "categories": ["Arts", "Science", "Engineering"] },
            { "name": "Queen Mary University of London", "city": "London", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of St Andrews", "city": "St Andrews", "categories": ["Arts", "Science", "Humanities"] },
            { "name": "University of York", "city": "York", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Reading", "city": "Reading", "categories": ["Science", "Arts", "Business"] },
            { "name": "University of East Anglia (UEA)", "city": "Norwich", "categories": ["Science", "Arts", "Environmental Studies"] },
            { "name": "University of Leicester", "city": "Leicester", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "University of Aberdeen", "city": "Aberdeen", "categories": ["Science", "Medicine", "Arts"] },
            { "name": "University of Dundee", "city": "Dundee", "categories": ["Medicine", "Science", "Arts"] },
            { "name": "University of Sussex", "city": "Brighton", "categories": ["Arts", "Science", "Social Sciences"] },
            { "name": "University of Strathclyde", "city": "Glasgow", "categories": ["Engineering", "Science", "Business"] },
            { "name": "University of Glasgow Caledonian", "city": "Glasgow", "categories": ["Arts", "Science", "Business"] }
        ], "Russia": [
            { "name": "Lomonosov Moscow State University", "city": "Moscow", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Saint Petersburg State University", "city": "Saint Petersburg", "categories": ["Science", "Arts", "Humanities"] },
            { "name": "Novosibirsk State University", "city": "Novosibirsk", "categories": ["Science", "Technology", "Engineering"] },
            { "name": "Tomsk State University", "city": "Tomsk", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Moscow Institute of Physics and Technology (MIPT)", "city": "Moscow", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "National Research Nuclear University MEPhI", "city": "Moscow", "categories": ["Science", "Engineering", "Technology"] },
            { "name": "Higher School of Economics (HSE)", "city": "Moscow", "categories": ["Business", "Social Sciences", "Economics"] },
            { "name": "Saint Petersburg Polytechnic University", "city": "Saint Petersburg", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Ural Federal University", "city": "Yekaterinburg", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Kazan Federal University", "city": "Kazan", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Moscow State Institute of International Relations (MGIMO)", "city": "Moscow", "categories": ["International Relations", "Law", "Business"] },
            { "name": "Bauman Moscow State Technical University", "city": "Moscow", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Peoples' Friendship University of Russia (RUDN)", "city": "Moscow", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Saint Petersburg State Electrotechnical University", "city": "Saint Petersburg", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Moscow State University of Civil Engineering", "city": "Moscow", "categories": ["Engineering", "Architecture", "Science"] },
            { "name": "ITMO University", "city": "Saint Petersburg", "categories": ["Technology", "Computer Science", "Engineering"] },
            { "name": "Peoples' Friendship University of Russia – Faculty of Law", "city": "Moscow", "categories": ["Law", "Social Sciences"] },
            { "name": "National Research Tomsk Polytechnic University", "city": "Tomsk", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Krasnoyarsk State Medical University", "city": "Krasnoyarsk", "categories": ["Medicine", "Science", "Health Sciences"] },
            { "name": "Moscow State University of Psychology & Education", "city": "Moscow", "categories": ["Arts", "Education", "Humanities"] },
            { "name": "Novosibirsk State Technical University", "city": "Novosibirsk", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Southern Federal University", "city": "Rostov-on-Don", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Tomsk Polytechnic University", "city": "Tomsk", "categories": ["Engineering", "Science", "Technology"] },
            { "name": "Peoples' Friendship University – Faculty of Economics", "city": "Moscow", "categories": ["Economics", "Business", "Finance"] },
            { "name": "Ufa State Aviation Technical University", "city": "Ufa", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Kazan National Research Technological University", "city": "Kazan", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Novosibirsk State Academy of Water Transport", "city": "Novosibirsk", "categories": ["Engineering", "Technology", "Science"] },
            { "name": "Moscow State Linguistic University", "city": "Moscow", "categories": ["Language", "Arts", "Humanities"] },
            { "name": "Perm State University", "city": "Perm", "categories": ["Science", "Arts", "Engineering"] },
            { "name": "Vladivostok State University of Economics and Service", "city": "Vladivostok", "categories": ["Economics", "Business", "Technology"] }
        ]
    }


}


export default universities;