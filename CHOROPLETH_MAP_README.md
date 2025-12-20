# Choropleth Map - Tagum City Setup

## What's Been Implemented

I've set up an interactive choropleth map for Tagum City with the following features:

### ✅ Completed
- **Leaflet.js Integration**: Interactive map library installed
- **Sample GeoJSON Data**: Placeholder coordinates for all 22 barangays of Tagum City
- **Color-coded Visualization**: Areas colored by number of rabies cases
- **Interactive Features**:
  - Hover to see barangay names
  - Click to view detailed information (cases, share percentage)
  - Legend showing case ranges
  - Zoom and pan capabilities

### 📍 Important: Getting Accurate Boundary Data

The current GeoJSON data uses **approximate coordinates** for demonstration. For production, you need accurate boundary data:

#### Option 1: Official Government Sources (Recommended)
1. **Philippine Statistics Authority (PSA)**
   - Visit: https://psa.gov.ph/
   - Request official barangay boundary files

2. **Department of the Interior and Local Government (DILG)**
   - Contact local Tagum City government offices
   - Request GIS shapefiles or GeoJSON data

3. **National Mapping and Resource Information Authority (NAMRIA)**
   - Official mapping agency of the Philippines
   - Provides accurate geospatial data

#### Option 2: OpenStreetMap
1. Visit: https://www.openstreetmap.org/
2. Search for "Tagum City"
3. Export boundary data using Overpass Turbo: https://overpass-turbo.eu/
4. Query example:
```
[out:json];
(
  area["name"="Tagum City"]->.a;
  rel(area.a)["admin_level"="10"];
);
out geom;
```

#### Option 3: GeoJSON.io
1. Visit: https://geojson.io/
2. Manually draw barangay boundaries
3. Export as GeoJSON

### 🔧 How to Update with Real Data

Once you have accurate GeoJSON data:

1. Open `src/data/tagumCityGeoJSON.js`
2. Replace the `coordinates` arrays with actual boundary coordinates
3. Ensure each feature has:
   ```javascript
   {
     "type": "Feature",
     "properties": {
       "name": "Barangay Name",
       "share": "Percentage",
       "cases": 0  // This will be updated from your data
     },
     "geometry": {
       "type": "Polygon",
       "coordinates": [[ /* actual coordinates */ ]]
     }
   }
   ```

### 🎨 Customization Options

**Change Colors:**
Edit the `getColor` function in `ChoroplethMap.js`:
```javascript
const getColor = (cases) => {
    if (cases === 0 || !cases) return '#e0e0e0';
    return cases > 40 ? '#8B0000' :
           cases > 30 ? '#DC143C' :
           cases > 20 ? '#FF6347' :
           cases > 10 ? '#FFA07A' :
                        '#FFE4B5';
};
```

**Change Map Center:**
Edit the coordinates in `ChoroplethMap.js`:
```javascript
mapInstance.current = L.map(mapRef.current).setView([7.445, 125.835], 12);
// [latitude, longitude], zoom level
```

**Change Map Tiles:**
You can use different map styles by changing the tile layer URL:
```javascript
// Satellite view
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}')

// Terrain view
L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
```

### 🔗 Integration with Your Data

The map is already connected to your `barangayData` state. When you update case numbers in your data:

```javascript
setBarangayData([
  { name: 'Apokon', share: '19.78%', cases: 26 },
  // Update cases here to see map colors change
]);
```

The map will automatically update colors based on the case numbers.

### 📦 Dependencies Installed
- `leaflet`: ^1.9.4 - Mapping library
- `react-leaflet`: ^4.2.1 - React bindings for Leaflet

### 🐛 Troubleshooting

**Map not showing:**
- Check browser console for errors
- Ensure Leaflet CSS is loaded
- Verify the map container has height set

**Boundaries not accurate:**
- This is expected! Replace with official GeoJSON data

**Colors not updating:**
- Ensure `barangayData` state includes `cases` property
- Check that barangay names match between data and GeoJSON

### 🚀 Next Steps

1. Obtain accurate GeoJSON boundary data for Tagum City barangays
2. Update `src/data/tagumCityGeoJSON.js` with real coordinates
3. Connect your backend API to update case numbers dynamically
4. Consider adding more interactive features (search, filters, etc.)
