import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { tagumCityGeoJSON } from '../../data/tagumCityGeoJSON';
import './ChoroplethMap.css';

function ChoroplethMap({ barangayData }) {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);

    useEffect(() => {
        // Initialize map only once
        if (!mapInstance.current) {
            // Create map centered on Tagum City
            mapInstance.current = L.map(mapRef.current).setView([7.445, 125.835], 12);

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(mapInstance.current);
        }

        // Case data mapping - merge with barangayData from Charts component
        const caseDataMap = {
            'Apokon': { share: '19.78%', cases: 26 },
            'Bincungan': { share: '32.75%', cases: 43 },
            'Busaon': { share: '20.25%', cases: 27 },
            'Canocotan': { share: '11%', cases: 15 },
            'Cuambogan': { share: 'NO DATA', cases: 0 },
            'La Filipina': { share: '------', cases: 0 },
            'Liboganon': { share: '------', cases: 0 },
            'Madaum': { share: 'NO DATA', cases: 0 },
            'Magdum': { share: '------', cases: 0 },
            'Magugpo East': { share: '-------', cases: 0 },
            'Magugpo North': { share: '-------', cases: 0 },
            'Magugpo South': { share: '-------', cases: 0 },
            'Magugpo West': { share: '-------', cases: 0 },
            'Mankilam': { share: '-------', cases: 0 },
            'New Balamban': { share: '-------', cases: 0 },
            'Nueva Fuerza': { share: '-------', cases: 0 },
            'Pagsabangan': { share: '-------', cases: 0 },
            'Pandapan': { share: '-------', cases: 0 },
            'San Agustin': { share: '-------', cases: 0 },
            'San Isidro': { share: '-------', cases: 0 },
            'San Miguel (Camp 4)': { share: '-------', cases: 0 },
            'Visayan Village': { share: '-------', cases: 0 },
            'Magugpo Poblacion': { share: '-------', cases: 0 }
        };

        // Enrich GeoJSON with case data
        const enrichedGeoJSON = {
            ...tagumCityGeoJSON,
            features: tagumCityGeoJSON.features.map(feature => {
                const barangayName = feature.properties.ADM4_EN;
                const caseData = caseDataMap[barangayName] || { share: '---', cases: 0 };
                
                return {
                    ...feature,
                    properties: {
                        ...feature.properties,
                        name: barangayName,
                        share: caseData.share,
                        cases: caseData.cases
                    }
                };
            })
        };

        // Function to get color based on case percentage
        const getColor = (cases) => {
            if (cases === 0 || !cases) return '#e0e0e0';
            return cases > 40 ? '#8B0000' :
                   cases > 30 ? '#DC143C' :
                   cases > 20 ? '#FF6347' :
                   cases > 10 ? '#FFA07A' :
                            '#FFE4B5';
        };

        // Style function for each feature
        const style = (feature) => {
            return {
                fillColor: getColor(feature.properties.cases),
                weight: 2,
                opacity: 1,
                color: '#226b85',
                dashArray: '3',
                fillOpacity: 0.7
            };
        };

        // Highlight feature on hover
        const highlightFeature = (e) => {
            const layer = e.target;
            layer.setStyle({
                weight: 5,
                color: '#666',
                dashArray: '',
                fillOpacity: 0.9
            });
            layer.bringToFront();
        };

        // Reset highlight on mouseout
        const resetHighlight = (e) => {
            geoJsonLayer.resetStyle(e.target);
        };

        // Show popup on click
        const onEachFeature = (feature, layer) => {
            layer.on({
                mouseover: highlightFeature,
                mouseout: resetHighlight,
                click: (e) => {
                    const props = feature.properties;
                    const popupContent = `
                        <div style="font-family: Arial, sans-serif;">
                            <h3 style="margin: 0 0 10px 0; color: #226b85;">${props.name}</h3>
                            <p style="margin: 5px 0;"><strong>Share:</strong> ${props.share}</p>
                            <p style="margin: 5px 0;"><strong>Cases:</strong> ${props.cases || 'No data'}</p>
                        </div>
                    `;
                    layer.bindPopup(popupContent).openPopup();
                }
            });

            // Add tooltip on hover
            layer.bindTooltip(feature.properties.name, {
                permanent: false,
                direction: 'center',
                className: 'barangay-tooltip'
            });
        };

        // Add GeoJSON layer with enriched data
        const geoJsonLayer = L.geoJSON(enrichedGeoJSON, {
            style: style,
            onEachFeature: onEachFeature
        }).addTo(mapInstance.current);

        // Fit map to bounds of GeoJSON
        mapInstance.current.fitBounds(geoJsonLayer.getBounds());

        // Add legend
        const legend = L.control({ position: 'bottomright' });
        legend.onAdd = function (map) {
            const div = L.DomUtil.create('div', 'info legend');
            const grades = [0, 10, 20, 30, 40];
            const labels = [];

            div.innerHTML = '<h4>Cases</h4>';
            
            for (let i = 0; i < grades.length; i++) {
                div.innerHTML +=
                    '<i style="background:' + getColor(grades[i] + 1) + '"></i> ' +
                    grades[i] + (grades[i + 1] ? '&ndash;' + grades[i + 1] + '<br>' : '+');
            }
            
            div.innerHTML += '<i style="background:#e0e0e0"></i> No Data';
            
            return div;
        };
        legend.addTo(mapInstance.current);

        // Cleanup function
        return () => {
            // Don't destroy map on every render, only on component unmount
        };
    }, [barangayData]);

    return (
        <div 
            ref={mapRef} 
            style={{ 
                height: '100%', 
                width: '100%',
                minHeight: '400px',
                borderRadius: '8px'
            }}
        />
    );
}

export default ChoroplethMap;
