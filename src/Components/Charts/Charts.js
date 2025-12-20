import './Charts.css';
import { useState, useEffect } from 'react';
import ChoroplethMap from './ChoroplethMap';

function Charts() {
    const [vaccineData, setVaccineData] = useState([
        { dose: '1st', percentage: 70.92 },
        { dose: '2nd', percentage: 61.37 },
        { dose: '3rd', percentage: 33.28 },
        { dose: '4th', percentage: 12.01 }
    ]);

    const [biteSourcesData, setBiteSourcesData] = useState([
        { animal: 'Canis lupus familiaris (Dog)', count: 85, percentage: 100 },
        { animal: 'Rodentia (Rats)', count: 45, percentage: 53 },
        { animal: 'Felis catus (Cat)', count: 30, percentage: 35 },
        { animal: 'Others', count: 15, percentage: 18 }
    ]);

    const [exposureCategories, setExposureCategories] = useState([
        {
            category: 'CAT I',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus est ultrices tellus dictum id quis vitae dictum id pretium lorem tortor convallis.',
            percentage: 35,
            color: '#8fa8b3'
        },
        {
            category: 'CAT II',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus est ultrices tellus dictum id quis vitae dictum id pretium lorem tortor convallis.',
            percentage: 25,
            color: '#e0e0e0'
        },
        {
            category: 'CAT III',
            description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus est ultrices tellus dictum id quis vitae dictum id pretium lorem tortor convallis.',
            percentage: 40,
            color: '#ffffff'
        }
    ]);

    const [distributionInfo, setDistributionInfo] = useState({
        title: 'RABIES CASE DISTRIBUTION BY BARANGGAY',
        subtitle: 'Percentage of City Total. This map shows each barangay\'s share of Tagum City\'s rabies cases, expressed as a percentage.'
    });

    const [barangayData, setBarangayData] = useState([
        { name: 'Apokon', share: '19.78%' },
        { name: 'Bincungan', share: '32.75%' },
        { name: 'Busaon', share: '20.25%' },
        { name: 'Canocotan', share: '11%' },
        { name: 'Cuambogan', share: 'NO DATA' },
        { name: 'La Filipina', share: '------' },
        { name: 'Liboganon', share: '------' },
        { name: 'Madaum', share: 'NO DATA' },
        { name: 'Magdum', share: '------' },
        { name: 'Magugpo East', share: '-------' },
        { name: 'Magugpo North', share: '-------' },
        { name: 'Magugpo South', share: '-------' },
        { name: 'Magugpo West', share: '-------' },
        { name: 'Mankilam', share: '-------' },
        { name: 'New Balamban', share: '-------' },
        { name: 'Nueva Fuerza', share: '-------' },
        { name: 'Pagsabangan', share: '-------' },
        { name: 'Pandapan', share: '-------' },
        { name: 'San Agustin', share: '-------' },
        { name: 'San Isidro', share: '-------' },
        { name: 'San Miguel (Camp 4)', share: '-------' },
        { name: 'Visayan Village', share: '-------' }
    ]);

    const [totalCasesData, setTotalCasesData] = useState({
        count: 132,
        trend: '+15%',
        period: 'last month'
    });

    const [biteReportData, setBiteReportData] = useState({
        count: 1024,
        trend: '+22%',
        period: 'this month'
    });

    const [monthlyCasesData, setMonthlyCasesData] = useState([
        { month: 'Jan', cases: 999 },
        { month: 'Feb', cases: 999 },
        { month: 'Mar', cases: 999 },
        { month: 'Apr', cases: 999 },
        { month: 'May', cases: 999 },
        { month: 'June', cases: 999 },
        { month: 'July', cases: 999 },
        { month: 'Aug', cases: 999 },
        { month: 'Sept', cases: 999 },
        { month: 'Oct', cases: 999 },
        { month: 'Nov', cases: 999 },
        { month: 'Dec', cases: 999 }
    ]);

    const [ageGroupData, setAgeGroupData] = useState([
        { ageRange: '0-4', male: 1.5, female: 1.2 },
        { ageRange: '5-9', male: 1.8, female: 1.6 },
        { ageRange: '10-14', male: 2.0, female: 1.9 },
        { ageRange: '15-19', male: 2.2, female: 2.1 },
        { ageRange: '20-24', male: 2.5, female: 2.4 },
        { ageRange: '25-29', male: 2.8, female: 2.7 },
        { ageRange: '30-34', male: 3.0, female: 2.9 },
        { ageRange: '35-39', male: 3.2, female: 3.1 },
        { ageRange: '40-44', male: 3.0, female: 3.0 },
        { ageRange: '45-49', male: 2.8, female: 2.8 },
        { ageRange: '50-54', male: 2.5, female: 2.6 },
        { ageRange: '55-59', male: 2.2, female: 2.3 },
        { ageRange: '60-64', male: 2.0, female: 2.1 },
        { ageRange: '65-69', male: 1.8, female: 1.9 },
        { ageRange: '70-74', male: 1.5, female: 1.7 },
        { ageRange: '75-79', male: 1.2, female: 1.4 },
        { ageRange: '80+', male: 1.0, female: 1.2 }
    ]);

    const totalBites = 4; // Total recorded

    // Fetch data from your system
    useEffect(() => {
        const fetchVaccineData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/vaccination-sessions');
                // const data = await response.json();
                // setVaccineData(data);
                
                // For now using mock data - replace this with actual API call
                console.log('Vaccine data loaded');
            } catch (error) {
                console.error('Error fetching vaccine data:', error);
            }
        };

        const fetchBiteSourcesData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/bite-sources');
                // const data = await response.json();
                // setBiteSourcesData(data);
                
                console.log('Bite sources data loaded');
            } catch (error) {
                console.error('Error fetching bite sources data:', error);
            }
        };

        const fetchExposureCategoryData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/exposure-categories');
                // const data = await response.json();
                // setExposureCategories(data);
                
                console.log('Exposure category data loaded');
            } catch (error) {
                console.error('Error fetching exposure category data:', error);
            }
        };

        const fetchDistributionInfo = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/distribution-info');
                // const data = await response.json();
                // setDistributionInfo(data);
                
                console.log('Distribution info loaded');
            } catch (error) {
                console.error('Error fetching distribution info:', error);
            }
        };

        const fetchBarangayData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/barangay-data');
                // const data = await response.json();
                // setBarangayData(data);
                
                console.log('Barangay data loaded');
            } catch (error) {
                console.error('Error fetching barangay data:', error);
            }
        };

        const fetchTotalCasesData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/total-cases');
                // const data = await response.json();
                // setTotalCasesData(data);
                
                console.log('Total cases data loaded');
            } catch (error) {
                console.error('Error fetching total cases data:', error);
            }
        };

        const fetchBiteReportData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/bite-report');
                // const data = await response.json();
                // setBiteReportData(data);
                
                console.log('Bite report data loaded');
            } catch (error) {
                console.error('Error fetching bite report data:', error);
            }
        };

        const fetchMonthlyCasesData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/monthly-cases');
                // const data = await response.json();
                // setMonthlyCasesData(data);
                
                console.log('Monthly cases data loaded');
            } catch (error) {
                console.error('Error fetching monthly cases data:', error);
            }
        };

        const fetchAgeGroupData = async () => {
            try {
                // Replace with your actual API endpoint
                // const response = await fetch('YOUR_API_ENDPOINT/age-group-data');
                // const data = await response.json();
                // setAgeGroupData(data);
                
                console.log('Age group data loaded');
            } catch (error) {
                console.error('Error fetching age group data:', error);
            }
        };

        fetchVaccineData();
        fetchBiteSourcesData();
        fetchExposureCategoryData();
        fetchDistributionInfo();
        fetchBarangayData();
        fetchTotalCasesData();
        fetchBiteReportData();
        fetchMonthlyCasesData();
        fetchAgeGroupData();
    }, []);

    return ( 
        <div className="charts-container">
            <header className="raven-header">
                <h1>RABIES AWARENESS AND VIGILANCE EXPOSURE NETWORK</h1>
            </header>

            <main className="charts-content">
                <div className="title">
                    <h1>
                        Animal Bite Reports — Dashboard
                        <span>Lorem ipsum dolor sit, amet consectetur adipisicing elit.</span>
                    </h1>
                    
                </div>
                <section className="main-chart-sections">
                    <div className="distribution-title">
                        <h1>
                            {distributionInfo.title}
                            <span>{distributionInfo.subtitle}</span>
                        </h1>
                    </div>
                    <div className="map-wrapper">
                        <div className="shares-per-baranggay">
                            <div className="header-row">
                                <span>NAME</span>
                                <span>SHARE</span>
                            </div>
                            <div className="main-rows">
                                {barangayData.map((barangay, index) => (
                                    <div key={index} className='row'>
                                        <span className='baranggay'>{barangay.name}</span>
                                        <span className='percentage'>{barangay.share}</span>
                                    </div>
                                ))}
                            </div>
                    </div>
                        <div className="choropleth-map">
                            <h2>CHOROPLETH MAP</h2>
                            <ChoroplethMap barangayData={barangayData} />
                        </div>
                    </div>
                    <div className="cases-wrapper">
                        <div className="total-cases">
                            <h2>TOTAL CASES THIS MONTH</h2>
                            <h1>{totalCasesData.count} cases</h1>
                            <span>Trend: {totalCasesData.trend} from {totalCasesData.period}</span>
                        </div>
                        <div className="bite-report">
                            <h2>ANNUAL BITE REPORTS</h2>
                            <h1>{biteReportData.count} reports</h1>
                            <span>Trend: {biteReportData.trend} from {biteReportData.period}</span>
                        </div>
                    </div>
                    <div className="sessions-wrapper">
                        <div className="vaxx-sessions">
                            <h2>VACCINATION SESSIONS COMPLETED</h2>
                            <div className="bar-chart">
                                {vaccineData.map((item, index) => (
                                    <div key={index} className="bar-item">
                                        <div className="percentage-label">{item.percentage}%</div>
                                        <div className="bar-container">
                                            <div 
                                                className="bar-fill" 
                                                style={{ height: `${item.percentage}%` }}
                                            ></div>
                                        </div>
                                        <div className="dose-label">{item.dose}</div>
                                    </div>
                                ))}
                            </div>
                            <span>Trend: +9% from this quarter.</span>
                        </div>
                        <div className="bite-sources">
                            <h2>Sources of Animal Bites in Tagum City</h2>
                            <span>This chart shows the distribution of rabies based on the type of biting animal reported.</span>
                            <div className="bite-list-header">
                                <span className="list-title">List of Animal Bites</span>
                                <span className="list-count">{totalBites} recorded</span>
                            </div>
                            <div className="horizontal-bar-chart">
                                {biteSourcesData.map((item, index) => (
                                    <div key={index} className="horizontal-bar-item">
                                        <div className="animal-name">{item.animal}</div>
                                        <div className="horizontal-bar-container">
                                            <div 
                                                className="horizontal-bar-fill" 
                                                style={{ width: `${item.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="cat-distribution">
                        <div className="categories-section">
                            <h2>Exposure Category Distribution</h2>
                            <div className="categories-list">
                                {exposureCategories.map((cat, index) => (
                                    <div key={index} className="category-item">
                                        <div className="category-header">
                                            <div className="category-indicator" style={{ backgroundColor: cat.color }}></div>
                                            <h3>{cat.category}</h3>
                                        </div>
                                        <p>{cat.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>      
                        <div className="pie-chart">
                            <svg viewBox="0 0 200 200" className="pie-chart-svg">
                                {(() => {
                                    let currentAngle = 0;
                                    return exposureCategories.map((cat, index) => {
                                        const angle = (cat.percentage / 100) * 360;
                                        const startAngle = currentAngle;
                                        currentAngle += angle;
                                        
                                        const startAngleRad = (startAngle - 90) * (Math.PI / 180);
                                        const endAngleRad = (currentAngle - 90) * (Math.PI / 180);
                                        
                                        const x1 = 100 + 90 * Math.cos(startAngleRad);
                                        const y1 = 100 + 90 * Math.sin(startAngleRad);
                                        const x2 = 100 + 90 * Math.cos(endAngleRad);
                                        const y2 = 100 + 90 * Math.sin(endAngleRad);
                                        
                                        const largeArcFlag = angle > 180 ? 1 : 0;
                                        
                                        const pathData = [
                                            `M 100 100`,
                                            `L ${x1} ${y1}`,
                                            `A 90 90 0 ${largeArcFlag} 1 ${x2} ${y2}`,
                                            `Z`
                                        ].join(' ');
                                        
                                        return (
                                            <path
                                                key={index}
                                                d={pathData}
                                                fill={cat.color}
                                                stroke="#226b85"
                                                strokeWidth="1"
                                            />
                                        );
                                    });
                                })()}
                            </svg>
                        </div>
                    </div>
                    <div className="monthly-cases">
                        <h2>Total Cases per Month</h2>
                        <div className="monthly-bar-chart">
                            {monthlyCasesData.map((item, index) => {
                                const maxCases = Math.max(...monthlyCasesData.map(d => d.cases));
                                const barHeight = (item.cases / maxCases) * 100;
                                
                                return (
                                    <div key={index} className="monthly-bar-item">
                                        <div className="monthly-bar-container">
                                            <div 
                                                className="monthly-bar-fill" 
                                                style={{ height: `${barHeight}%` }}
                                            ></div>
                                        </div>
                                        <div className="monthly-label">
                                            <span className="month-name">{item.month}</span>
                                            <span className="month-cases">{item.cases}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    <div className="age-group-pyramid">
                        <h2>Age Group (in thousands)</h2>
                        <div className="pyramid-header">
                            <span className="gender-label male-label">Male</span>
                            <span className="gender-label female-label">Female</span>
                        </div>
                        <div className="pyramid-chart">
                            {ageGroupData.map((item, index) => {
                                const maxValue = Math.max(...ageGroupData.flatMap(d => [d.male, d.female]));
                                const maleWidth = (item.male / maxValue) * 100;
                                const femaleWidth = (item.female / maxValue) * 100;
                                
                                return (
                                    <div key={index} className="pyramid-row">
                                        <div className="male-bar" style={{ width: `${maleWidth}%` }}></div>
                                        <div className="age-label">{item.ageRange}</div>
                                        <div className="female-bar" style={{ width: `${femaleWidth}%` }}></div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="pyramid-footer">
                            <span className="footer-label">Age Group</span>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default Charts;
