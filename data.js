/**
 * MDM Dawadi Hospital - Static Content Configuration
 * 
 * HOW TO EDIT:
 * 1. Open this file in any text editor.
 * 2. Add or remove items in the lists below.
 * 3. Save the file and your website will update automatically.
 */

const STATIC_DATA = {
    gallery: [
        {
            id: '1',
            url: 'images/hospital-photos/exterior.jpg',
            caption: 'Hospital Building'
        },
        {
            id: '2',
            url: 'images/hospital-photos/surgery.png',
            caption: 'Advanced Operation Theatre'
        },
        {
            id: '3',
            url: 'images/hospital-photos/patient-care.png',
            caption: 'Compassionate Patient Care'
        },
        {
            id: '4',
            url: 'images/hospital-photos/consultation.png',
            caption: 'Expert Consultation'
        }
    ],
    videos: [
        {
            id: '1',
            videoId: 'dQw4w9WgXcQ', // Example ID - Replace with real YouTube Video IDs
            title: 'Welcome to MDM Dawadi Hospital',
            date: '2024-01-15'
        },
        {
            id: '2',
            videoId: 'LXb3EKWsInQ', // Example ID
            title: 'Our Advanced ICU Facilities',
            date: '2024-02-20'
        }
    ],
    blog: [
        {
            id: '1',
            title: 'Welcome to Our New Website',
            description: 'We are thrilled to launch our new digital presence to better serve the Dombivli community. Access our services, book appointments, and learn about health online.',
            image: 'images/hospital-photos/exterior.jpg',
            date: 'December 7, 2024',
            youtubeUrl: ''
        },
        {
            id: '2',
            title: 'Understanding Heart Health',
            description: 'Regular checkups are vital for maintaining a healthy heart. Our cardiology department offers comprehensive screening packages.',
            image: 'images/hospital-photos/patient-care.png',
            date: 'November 28, 2024',
            youtubeUrl: ''
        }
    ]
};

// DataManager Interface (Do not edit below this line unless you know what you are doing)
const DataManager = {
    getGalleryImages: () => STATIC_DATA.gallery,
    getVideos: () => STATIC_DATA.videos,
    getBlogPosts: () => STATIC_DATA.blog,

    // Legacy placeholders to prevent errors if code calls them
    addGalleryImage: () => console.log('Admin features disabled'),
    deleteGalleryImage: () => console.log('Admin features disabled'),
    addVideo: () => console.log('Admin features disabled'),
    deleteVideo: () => console.log('Admin features disabled'),
    addBlogPost: () => console.log('Admin features disabled'),
    updateBlogPost: () => console.log('Admin features disabled'),
    deleteBlogPost: () => console.log('Admin features disabled'),
    seedInitialData: () => console.log('Using static data')
};
