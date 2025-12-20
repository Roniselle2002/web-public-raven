import './RabEd.css';
import { useState, useEffect } from 'react';
import rabiesImage from '../../Images/rabieskuan.jpg';

function RabEd() {
    const [selectedArticle, setSelectedArticle] = useState(null);
    const [imageModalOpen, setImageModalOpen] = useState(false);
    const [zoomLevel, setZoomLevel] = useState(1);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (imageModalOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [imageModalOpen]);

    const articles = [
        {
            id: 1,
            title: "SPIKING NEW CASES IN TAGUM CITY, DAVAO",
            author: "CITY HEALTH OFFICE",
            date: "November 24, 2025",
            preview: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et totam vitae ut modi reprehenderit natus perspiciatis optio repellat accusantium! Maiores enim autem harum? Consectetur ipsam velit optio exercitationem, at alias?",
            image: rabiesImage,
            content: [
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas."
            ]
        },
        {
            id: 2,
            title: "RABIES VACCINATION CAMPAIGN",
            author: "CITY HEALTH OFFICE",
            date: "November 23, 2025",
            preview: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et totam vitae ut modi reprehenderit natus perspiciatis optio repellat accusantium! Maiores enim autem harum? Consectetur ipsam velit optio exercitationem, at alias?",
            content: [
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas."
            ]
        },
        {
            id: 3,
            title: "RABIES SPOT MAPS",
            author: "CITY HEALTH OFFICE",
            date: "November 17, 2025",
            preview: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Et totam vitae ut modi reprehenderit natus perspiciatis optio repellat accusantium! Maiores enim autem harum? Consectetur ipsam velit optio exercitationem, at alias?",
            content: [
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.",
                "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor pulvinar vivamus. Faucibus nec metus bibendum egestas."
            ]
        }
    ];

    const handleArticleClick = (article) => {
        setSelectedArticle(article);
    };

    const handleBackClick = () => {
        setSelectedArticle(null);
    };

    const handleImageClick = () => {
        setImageModalOpen(true);
        setZoomLevel(1);
    };

    const handleCloseModal = () => {
        setImageModalOpen(false);
        setZoomLevel(1);
    };

    const handleZoom = (e) => {
        e.preventDefault();
        e.stopPropagation();
        
        const delta = e.deltaY > 0 ? -0.1 : 0.1;
        setZoomLevel(prev => {
            const newZoom = prev + delta;
            return Math.min(Math.max(newZoom, 0.5), 3);
        });
    };

    return ( 
        <div className="rabed-container">
            <header className="raven-header">
                <h1>RABIES AWARENESS AND VIGILANCE EXPOSURE NETWORK</h1>
            </header>
            <main className="rabed-content">
                <div className="title">
                    <h1>Rabies Education (RabEd)</h1>
                    <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsum incidunt, molestiae quaerat dolores quam optio minima ab quisquam, tempora nesciunt exercitationem aut temporibus odit, excepturi accusamus laudantium voluptatum architecto inventore.</span>
                </div>
                
                {selectedArticle ? (
                    // Article Detail View
                    <div className="article-detail">
                        <button className="back-button" onClick={handleBackClick}>
                            <span className="arrow">←</span>
                        </button>
                        
                        {selectedArticle.image && (
                            <>
                                <div className="article-image" onClick={handleImageClick}>
                                    <img src={selectedArticle.image} alt={selectedArticle.title} />
                                </div>
                                
                                {imageModalOpen && (
                                    <div className="image-modal" onClick={handleCloseModal}>
                                        <div 
                                            className="modal-content" 
                                            onClick={(e) => e.stopPropagation()}
                                            onWheel={handleZoom}
                                        >
                                            <img 
                                                src={selectedArticle.image} 
                                                alt={selectedArticle.title}
                                                style={{ transform: `scale(${zoomLevel})` }}
                                            />
                                        </div>
                                    </div>
                                )}
                            </>
                        )}
                        
                        <div className="article-content">
                            <h2>{selectedArticle.title}</h2>
                            <p className="article-meta">
                                Posted by <span className="author">{selectedArticle.author}</span>
                            </p>
                            <p className="article-date">{selectedArticle.date}</p>
                            
                            <div className="article-body">
                                {selectedArticle.content.map((paragraph, index) => (
                                    <p key={index}>{paragraph}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                ) : (
                    // Article List View
                    <section className="rab-education">
                        <div className="articles-grid">
                            {articles.map((article) => (
                                <div 
                                    key={article.id} 
                                    className="rabed-article"
                                    onClick={() => handleArticleClick(article)}
                                >
                                    <div className="post">
                                        <h3>{article.title}</h3>
                                        <h5>Posted by <span>{article.author}</span></h5>
                                        <h5>{article.date}</h5>
                                        <p>{article.preview}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </div>
    );
}

export default RabEd;
