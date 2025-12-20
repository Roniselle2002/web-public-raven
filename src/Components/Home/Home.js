import './Home.css';
import ravenLogo from '../../Images/RAVEN LOGO 1.png';

function Home() {
  return (
    <div className="home-container">
        <header className="raven-header">
            <h1>RABIES AWARENESS AND VIGILANCE EXPOSURE NETWORK</h1>
        </header>
        <main className="home-content">
            <section className="homepage">
                <h1>Welcome to</h1>
                <img src={ravenLogo} alt="RAVEN Logo" />

                <p>Rabies Awareness and Vigilance Exposure Network (RAVEN) is a mobile web-based system that supports healthcare providers through streamlined case logging and vaccination follow-ups, while simultaneously equipping Tagum City residents with accessible information and emergency action steps. This fusion of operational efficiency and grassroots engagement defines its core purpose.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.</p>
            </section>
        </main>
    </div>
  );
}

export default Home;
