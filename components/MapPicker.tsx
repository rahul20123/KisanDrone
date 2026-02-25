
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { MapPin, Info, RefreshCw, Undo2, FileCode, Check, Trash2, MousePointer2, Pencil, Copy } from 'lucide-react';

interface Point {
  x: number;
  y: number;
  id: string;
}

interface MapPickerProps {
  onAreaCalculated: (acres: number) => void;
}

const MapPicker: React.FC<MapPickerProps> = ({ onAreaCalculated }) => {
  const [points, setPoints] = useState<Point[]>([]);
  const [draggingPointId, setDraggingPointId] = useState<string | null>(null);
  const [drawingMode, setDrawingMode] = useState<'point' | 'freehand'>('point');
  const [isDrawing, setIsDrawing] = useState(false);
  const [geoJsonInput, setGeoJsonInput] = useState('');
  const [showImport, setShowImport] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Conversion factor: 100 pixels = 50 meters (for simulation)
  const PIXELS_TO_METERS = 0.5; 

  const calculateShoelaceArea = useCallback((pts: Point[]) => {
    if (pts.length < 3) return 0;
    
    let area = 0;
    for (let i = 0; i < pts.length; i++) {
      const j = (i + 1) % pts.length;
      area += pts[i].x * pts[j].y;
      area -= pts[j].x * pts[i].y;
    }
    
    const pixelArea = Math.abs(area) / 2;
    const meterArea = pixelArea * (PIXELS_TO_METERS * PIXELS_TO_METERS);
    const acres = meterArea * 0.000247105;
    
    return parseFloat(acres.toFixed(2));
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (drawingMode === 'freehand') {
      setIsDrawing(true);
      setPoints([{ x, y, id: Math.random().toString(36).substring(7) }]);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (drawingMode === 'freehand' && isDrawing) {
      const lastPoint = points[points.length - 1];
      if (!lastPoint || Math.hypot(x - lastPoint.x, y - lastPoint.y) > 5) {
        const newPoints = [...points, { x, y, id: Math.random().toString(36).substring(7) }];
        setPoints(newPoints);
      }
    } else if (drawingMode === 'point' && draggingPointId) {
      const updatedPoints = points.map(p => p.id === draggingPointId ? { ...p, x, y } : p);
      setPoints(updatedPoints);
      if (updatedPoints.length >= 3) {
        onAreaCalculated(calculateShoelaceArea(updatedPoints));
      }
    }
  };

  const handleMouseUp = () => {
    if (drawingMode === 'freehand' && isDrawing) {
      setIsDrawing(false);
      if (points.length >= 3) {
        onAreaCalculated(calculateShoelaceArea(points));
      }
    }
    setDraggingPointId(null);
  };

  const handleContainerClick = (e: React.MouseEvent) => {
    if (drawingMode !== 'point' || draggingPointId) return;
    if (!containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newPoint = { x, y, id: Math.random().toString(36).substring(7) };
    const newPoints = [...points, newPoint];
    setPoints(newPoints);
    
    if (newPoints.length >= 3) {
      onAreaCalculated(calculateShoelaceArea(newPoints));
    }
  };

  const handlePointMouseDown = (e: React.MouseEvent, id: string) => {
    if (drawingMode !== 'point') return;
    e.stopPropagation();
    setDraggingPointId(id);
  };

  const undo = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newPoints = points.slice(0, -1);
    setPoints(newPoints);
    onAreaCalculated(newPoints.length >= 3 ? calculateShoelaceArea(newPoints) : 0);
  };

  const reset = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPoints([]);
    onAreaCalculated(0);
  };

  const handleImportGeoJson = () => {
    try {
      const parsed = JSON.parse(geoJsonInput);
      let rawCoords: number[][] = [];
      
      // Support various GeoJSON structures
      if (parsed.type === "FeatureCollection") {
        rawCoords = parsed.features[0]?.geometry?.coordinates[0] || [];
      } else if (parsed.type === "Feature") {
        rawCoords = parsed.geometry?.coordinates[0] || [];
      } else if (parsed.type === "Polygon") {
        rawCoords = parsed.coordinates[0] || [];
      } else {
        rawCoords = parsed.coordinates?.[0] || [];
      }

      if (rawCoords.length < 3) throw new Error("Not enough coordinates");

      // Scaling logic to fit container (300px approx)
      const lons = rawCoords.map(c => c[0]);
      const lats = rawCoords.map(c => c[1]);
      const minLon = Math.min(...lons);
      const maxLon = Math.max(...lons);
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);

      const width = maxLon - minLon;
      const height = maxLat - minLat;
      const padding = 40;
      const canvasWidth = containerRef.current?.clientWidth || 300;
      const canvasHeight = 288; // h-72

      const scale = Math.min(
        (canvasWidth - padding * 2) / (width || 1),
        (canvasHeight - padding * 2) / (height || 1)
      );

      const importedPoints = rawCoords.map((c, i) => ({
        x: padding + (c[0] - minLon) * scale,
        y: canvasHeight - (padding + (c[1] - minLat) * scale), // Flip Y for map-like behavior
        id: `imp-${i}-${Date.now()}`
      }));

      setPoints(importedPoints);
      onAreaCalculated(calculateShoelaceArea(importedPoints));
      setShowImport(false);
      setDrawingMode('point'); // Switch to point mode so they can adjust corners
    } catch (e) {
      alert("Invalid GeoJSON format. Please ensure it is a valid Polygon Feature.");
    }
  };

  const loadSample = () => {
    const sample = {
      "type": "Feature",
      "geometry": {
        "type": "Polygon",
        "coordinates": [[
          [77.2090, 28.6139],
          [77.2150, 28.6139],
          [77.2150, 28.6200],
          [77.2090, 28.6200],
          [77.2090, 28.6139]
        ]]
      }
    };
    setGeoJsonInput(JSON.stringify(sample, null, 2));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center px-1">
          <label className="font-bold text-gray-700 flex items-center gap-2">
            <MapPin size={18} className="text-kisan-green" />
            Farm Boundary / खेत की सीमा
          </label>
          <div className="flex gap-2 bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => { setDrawingMode('point'); reset({ stopPropagation: () => {} } as any); }}
              className={`p-2 rounded-lg transition ${drawingMode === 'point' ? 'bg-white shadow text-kisan-green' : 'text-gray-400'}`}
              title="Point Selection"
            >
              <MousePointer2 size={16} />
            </button>
            <button 
              onClick={() => { setDrawingMode('freehand'); reset({ stopPropagation: () => {} } as any); }}
              className={`p-2 rounded-lg transition ${drawingMode === 'freehand' ? 'bg-white shadow text-kisan-green' : 'text-gray-400'}`}
              title="Freehand Draw"
            >
              <Pencil size={16} />
            </button>
          </div>
        </div>

        <div className="flex justify-between items-center px-1">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
            {drawingMode === 'point' ? 'Tap corners of your farm' : 'Trace around your farm'}
          </p>
          <div className="flex gap-3">
            <button 
              onClick={() => setShowImport(!showImport)} 
              className={`transition flex items-center gap-1 text-[10px] font-black uppercase ${showImport ? 'text-blue-600' : 'text-gray-400'}`}
            >
              <FileCode size={14} /> Import
            </button>
            <button onClick={undo} disabled={points.length === 0} className="text-gray-400 hover:text-amber-500 disabled:opacity-30 transition">
              <Undo2 size={16} />
            </button>
            <button onClick={reset} disabled={points.length === 0} className="text-gray-400 hover:text-red-500 disabled:opacity-30 transition">
              <Trash2 size={16} />
            </button>
          </div>
        </div>
      </div>

      {showImport && (
        <div className="bg-white p-4 rounded-3xl border-2 border-blue-100 shadow-xl animate-in fade-in slide-in-from-top-4 z-20 relative">
          <div className="flex justify-between items-center mb-3">
            <h4 className="text-xs font-black text-blue-900 uppercase">Paste GeoJSON Data</h4>
            <button onClick={loadSample} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-1 rounded-md font-bold flex items-center gap-1">
              <Copy size={12} /> Load Sample
            </button>
          </div>
          <textarea 
            className="w-full h-32 bg-gray-50 border-2 border-gray-100 rounded-2xl p-3 text-[10px] font-mono mb-3 focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder='{ "type": "Polygon", "coordinates": [...] }'
            value={geoJsonInput}
            onChange={(e) => setGeoJsonInput(e.target.value)}
          />
          <div className="flex gap-2">
             <button onClick={() => setShowImport(false)} className="flex-1 bg-gray-100 text-gray-500 py-3 rounded-xl text-xs font-bold">Cancel</button>
             <button onClick={handleImportGeoJson} className="flex-[2] bg-blue-600 text-white py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-100 active:scale-95 transition">
              <Check size={16} /> Apply Boundary
            </button>
          </div>
        </div>
      )}

      <div 
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onClick={handleContainerClick}
        className={`relative w-full h-72 bg-emerald-50 rounded-[32px] border-2 shadow-inner transition-colors duration-300 overflow-hidden select-none ${points.length >= 3 ? 'border-kisan-green bg-emerald-50/50' : 'border-dashed border-emerald-200'} ${drawingMode === 'freehand' ? 'cursor-pencil' : 'cursor-crosshair'}`}
        style={{ cursor: drawingMode === 'freehand' ? 'url("data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxNiIgaGVpZ2h0PSIxNiI+PHBhdGggZD0iTTExLjggMS44TDE0LjIgNC4yIDQuOCAxMy42IDIgMTQgMi40IDExLjIgMTEuOCAxLjh6IiBmaWxsPSIjMTBiOTgxIi8+PC9zdmc+"), auto' : 'crosshair' }}
      >
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]"></div>
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#10b981_0.5px,transparent_0.5px)] [background-size:15px_15px]"></div>
        
        <div className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-gray-100 shadow-sm text-[10px] font-bold text-gray-500 flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${points.length >= 3 ? 'bg-kisan-green animate-pulse' : 'bg-gray-300'}`}></div>
          {points.length < 3 ? (drawingMode === 'point' ? `Need ${3 - points.length} more points` : 'Start tracing') : 'Boundary Active'}
        </div>

        <svg className="absolute inset-0 w-full h-full drop-shadow-sm">
          {points.length > 0 && (
            <>
              {points.length >= 3 && (
                <polygon 
                  points={points.map(p => `${p.x},${p.y}`).join(' ')}
                  fill="rgba(16, 185, 129, 0.25)"
                  stroke="#10b981"
                  strokeWidth={drawingMode === 'freehand' ? "2" : "3"}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              )}
              
              {points.length < 3 && points.length > 1 && (
                <polyline 
                  points={points.map(p => `${p.x},${p.y}`).join(' ')}
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                />
              )}

              {drawingMode === 'point' && points.map((p, i) => (
                <g key={p.id}>
                  <circle 
                    cx={p.x} 
                    cy={p.y} 
                    r={draggingPointId === p.id ? "12" : "8"} 
                    fill={draggingPointId === p.id ? "#059669" : "#10b981"}
                    stroke="white"
                    strokeWidth="3"
                    className="cursor-move transition-all duration-200"
                    onMouseDown={(e) => handlePointMouseDown(e, p.id)}
                  />
                </g>
              ))}
            </>
          )}
        </svg>

        {points.length === 0 && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-emerald-600/40 text-center p-8 animate-in fade-in zoom-in-95 pointer-events-none">
            <div className="w-20 h-20 bg-emerald-100/50 rounded-full flex items-center justify-center mb-4">
              {drawingMode === 'point' ? <MapPin size={40} className="opacity-40" /> : <Pencil size={40} className="opacity-40" />}
            </div>
            <p className="text-sm font-black uppercase tracking-widest mb-1 text-emerald-800/60">
              {drawingMode === 'point' ? 'Mark Corners' : 'Trace Boundary'}
            </p>
            <p className="text-[10px] max-w-[200px] font-bold">
              {drawingMode === 'point' ? 'Tap each corner of your field on the map' : 'Hold and move your finger to trace the shape'}
            </p>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <div className="flex-1 bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-3">
          <div className="p-2.5 bg-emerald-50 rounded-2xl text-kisan-green">
            <Info size={20} />
          </div>
          <p className="text-[10px] text-gray-500 font-medium leading-relaxed">
            <span className="font-black text-gray-800 block mb-0.5">Measurement Guide:</span>
            {drawingMode === 'point' 
              ? 'Tap each corner to measure. Drag points to adjust. Accuracy is best for 4+ points.' 
              : 'Keep your finger on the screen to draw. The area will calculate once you release.'}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MapPicker;
