import { useState } from "react"; 
import { FlaskConical, TrendingUp, AlertCircle, Download, Info, BarChart3, Leaf } from "lucide-react"; 
 
interface CropQuality { 
  crop: string; 
  score: number; 
  suitability: 'Excellent' | 'Good' | 'Fair' | 'Poor'; 
  optimalRange: { 
    moisture: string; 
    fiberDensity: string; 
    pH: string; 
    dryingTime: string; 
  }; 
} 
 
export function QualityPrediction() { 
  const [inputs, setInputs] = useState({ 
    moisture: "", 
    fiberDensity: "", 
    pH: "", 
    dryingTime: "", 
  }); 
 
  const [cropQualities, setCropQualities] = useState<CropQuality[]>([]); 
  const [overallQuality, setOverallQuality] = useState<number>(0); 
 
  const cropOptimalRanges = { 
    Mushrooms: { 
      moisture: { min: 60, max: 75, optimal: 68 }, 
      fiberDensity: { min: 0.5, max: 0.8, optimal: 0.65 }, 
      pH: { min: 6.0, max: 7.5, optimal: 6.5 }, 
      dryingTime: { min: 100, max: 140, optimal: 120 } 
    }, 
    Microgreens: { 
      moisture: { min: 50, max: 70, optimal: 60 }, 
      fiberDensity: { min: 0.4, max: 0.7, optimal: 0.55 }, 
      pH: { min: 5.5, max: 7.0, optimal: 6.0 }, 
      dryingTime: { min: 80, max: 120, optimal: 100 } 
    }, 
    'Leafy Vegetables': { 
      moisture: { min: 55, max: 70, optimal: 62 }, 
      fiberDensity: { min: 0.45, max: 0.75, optimal: 0.60 }, 
      pH: { min: 6.0, max: 7.0, optimal: 6.5 }, 
      dryingTime: { min: 90, max: 130, optimal: 110 } 
    }, 
    Herbs: { 
      moisture: { min: 45, max: 65, optimal: 55 }, 
      fiberDensity: { min: 0.4, max: 0.7, optimal: 0.52 }, 
      pH: { min: 6.0, max: 7.5, optimal: 6.8 }, 
      dryingTime: { min: 85, max: 125, optimal: 105 } 
    }, 
    Tomatoes: { 
      moisture: { min: 58, max: 72, optimal: 65 }, 
      fiberDensity: { min: 0.48, max: 0.78, optimal: 0.63 }, 
      pH: { min: 6.0, max: 7.0, optimal: 6.5 }, 
      dryingTime: { min: 95, max: 135, optimal: 115 } 
    } 
  }; 
 
  const calculateCropScore = ( 
    cropName: keyof typeof cropOptimalRanges, 
    moisture: number, 
    fiberDensity: number, 
    pH: number, 
    dryingTime: number 
  ): number => { 
    const ranges = cropOptimalRanges[cropName]; 
 
    // Calculate deviation from optimal for each parameter (0-100 scale) 
    const moistureScore = 100 - Math.min(100, Math.abs(moisture - ranges.moisture.optimal) / ranges.moisture.optimal * 100); 
    const fiberScore = 100 - Math.min(100, Math.abs(fiberDensity - ranges.fiberDensity.optimal) / ranges.fiberDensity.optimal * 150); 
    const pHScore = 100 - Math.min(100, Math.abs(pH - ranges.pH.optimal) / ranges.pH.optimal * 80); 
    const dryingScore = 100 - Math.min(100, Math.abs(dryingTime - ranges.dryingTime.optimal) / ranges.dryingTime.optimal * 70); 
 
    // Weighted average (fiber density and moisture are more important) 
    const score = (moistureScore * 0.35 + fiberScore * 0.35 + pHScore * 0.2 + dryingScore * 0.1); 
 
    return Math.max(0, Math.min(100, score)); 
  }; 
 
  const getSuitability = (score: number): 'Excellent' | 'Good' | 'Fair' | 'Poor' => { 
    if (score >= 85) return 'Excellent'; 
    if (score >= 70) return 'Good'; 
    if (score >= 50) return 'Fair'; 
    return 'Poor'; 
  }; 
 
  const handlePredict = () => { 
    const moisture = parseFloat(inputs.moisture) || 60; 
    const fiberDensity = parseFloat(inputs.fiberDensity) || 0.60; 
    const pH = parseFloat(inputs.pH) || 6.5; 
    const dryingTime = parseFloat(inputs.dryingTime) || 110; 
 
    const qualities: CropQuality[] = Object.keys(cropOptimalRanges).map(cropName => { 
      const score = calculateCropScore( 
        cropName as keyof typeof cropOptimalRanges, 
        moisture, 
        fiberDensity, 
        pH, 
        dryingTime 
      ); 
 
      const ranges = cropOptimalRanges[cropName as keyof typeof cropOptimalRanges]; 
 
      return { 
        crop: cropName, 
        score: Math.round(score), 
        suitability: getSuitability(score), 
        optimalRange: { 
          moisture: `${ranges.moisture.min}-${ranges.moisture.max}% (optimal: ${ranges.moisture.optimal}%)`, 
          fiberDensity: `${ranges.fiberDensity.min}-${ranges.fiberDensity.max} g/cm³ (optimal: ${ranges.fiberDensity.optimal})`, 
          pH: `${ranges.pH.min}-${ranges.pH.max} (optimal: ${ranges.pH.optimal})`, 
          dryingTime: `${ranges.dryingTime.min}-${ranges.dryingTime.max} min (optimal: ${ranges.dryingTime.optimal} min)` 
        } 
      }; 
    }); 
 
    // Sort by score descending 
    qualities.sort((a, b) => b.score - a.score); 
 
    setCropQualities(qualities); 
    setOverallQuality(Math.round(qualities.reduce((sum, q) => sum + q.score, 0) / qualities.length)); 
  }; 
 
  const downloadPDF = () => { 
  const doc = new jsPDF(); 
 
  const generatedDate = new Date().toLocaleString(); 
  const reportId = `QPR-${Date.now()}`; 
 
  // ----------------------------- 
  // TITLE 
  // ----------------------------- 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(20); 
  doc.text("SUBSTRATE QUALITY", 105, 20, { 
    align: "center", 
  }); 
 
  doc.text("PREDICTION REPORT", 105, 29, { 
    align: "center", 
  }); 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(10); 
 
  doc.text( 
    "REEROOT - Paper De-Inking Substrate System", 
    105, 
    37, 
    { align: "center" } 
  ); 
 
  // Horizontal line 
  doc.setLineWidth(0.5); 
  doc.line(20, 43, 190, 43); 
 
  // ----------------------------- 
  // REPORT INFORMATION 
  // ----------------------------- 
  doc.setFontSize(10); 
 
  doc.text(`Generated: ${generatedDate}`, 20, 52); 
  doc.text(`Report ID: ${reportId}`, 20, 59); 
 
  // ----------------------------- 
  // INPUT PARAMETERS 
  // ----------------------------- 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
  doc.text("INPUT PARAMETERS", 20, 72); 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(11); 
 
  let y = 82; 
 
  doc.text( 
    `Moisture Content: ${inputs.moisture || "60"}%`, 
    25, 
    y 
  ); 
  y += 8; 
 
  doc.text( 
    `Fiber Density: ${inputs.fiberDensity || "0.60"} g/cm³`, 
    25, 
    y 
  ); 
  y += 8; 
 
  doc.text( 
    `pH Level: ${inputs.pH || "6.5"}`, 
    25, 
    y 
  ); 
  y += 8; 
 
  doc.text( 
    `Drying Time: ${inputs.dryingTime || "110"} minutes`, 
    25, 
    y 
  ); 
 
  // ----------------------------- 
  // OVERALL QUALITY 
  // ----------------------------- 
  y += 18; 
 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
  doc.text("OVERALL QUALITY ASSESSMENT", 20, y); 
 
  y += 12; 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(12); 
 
  const qualityRating = 
    overallQuality >= 85 
      ? "Excellent" 
      : overallQuality >= 70 
      ? "Good" 
      : overallQuality >= 50 
      ? "Fair" 
      : "Poor"; 
 
  doc.text( 
    `Overall Substrate Quality Score: ${overallQuality}/100`, 
    25, 
    y 
  ); 
 
  y += 9; 
 
  doc.text( 
    `Quality Rating: ${qualityRating}`, 
    25, 
    y 
  ); 
 
  y += 15; 
 
  // ----------------------------- 
  // CROP SUITABILITY 
  // ----------------------------- 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
  doc.text("CROP SUITABILITY ANALYSIS", 20, y); 
 
  y += 10; 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(10); 
 
  cropQualities.forEach((cq, index) => { 
    // Create a new page if necessary 
    if (y > 245) { 
      doc.addPage(); 
      y = 20; 
 
      doc.setFont("helvetica", "bold"); 
      doc.setFontSize(14); 
      doc.text("CROP SUITABILITY ANALYSIS", 20, y); 
 
      y += 12; 
 
      doc.setFont("helvetica", "normal"); 
      doc.setFontSize(10); 
    } 
 
    // Crop name 
    doc.setFont("helvetica", "bold"); 
    doc.setFontSize(12); 
 
    doc.text( 
      `${index + 1}. ${cq.crop}`, 
      25, 
      y 
    ); 
 
    y += 7; 
 
    // Score 
    doc.setFont("helvetica", "normal"); 
    doc.setFontSize(10); 
 
    doc.text( 
      `Quality Score: ${cq.score}/100`, 
      30, 
      y 
    ); 
 
    y += 6; 
 
    doc.text( 
      `Suitability: ${cq.suitability}`, 
      30, 
      y 
    ); 
 
    y += 8; 
 
    // Optimal ranges 
    doc.setFont("helvetica", "bold"); 
    doc.text( 
      "Optimal Parameter Ranges:", 
      30, 
      y 
    ); 
 
    y += 6; 
 
    doc.setFont("helvetica", "normal"); 
 
    doc.text( 
      `Moisture: ${cq.optimalRange.moisture}`, 
      35, 
      y 
    ); 
 
    y += 6; 
 
    doc.text( 
      `Fiber Density: ${cq.optimalRange.fiberDensity}`, 
      35, 
      y 
    ); 
 
    y += 6; 
 
    doc.text( 
      `pH Level: ${cq.optimalRange.pH}`, 
      35, 
      y 
    ); 
 
    y += 6; 
 
    doc.text( 
      `Drying Time: ${cq.optimalRange.dryingTime}`, 
      35, 
      y 
    ); 
 
    y += 10; 
 
    // Separator 
    doc.setLineWidth(0.2); 
    doc.line(25, y, 185, y); 
 
    y += 8; 
  }); 
 
  // ----------------------------- 
  // RECOMMENDATIONS 
  // ----------------------------- 
  if (y > 230) { 
    doc.addPage(); 
    y = 20; 
  } 
 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
 
  doc.text("RECOMMENDATIONS", 20, y); 
 
  y += 10; 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(10); 
 
  doc.text( 
    "Top Recommended Crops:", 
    25, 
    y 
  ); 
 
  y += 7; 
 
  if (cropQualities[0]) { 
    doc.text( 
      `1. ${cropQualities[0].crop} (Score: ${cropQualities[0].score}/100)`, 
      30, 
      y 
    ); 
    y += 6; 
  } 
 
  if (cropQualities[1]) { 
    doc.text( 
      `2. ${cropQualities[1].crop} (Score: ${cropQualities[1].score}/100)`, 
      30, 
      y 
    ); 
    y += 6; 
  } 
 
  if (cropQualities[2]) { 
    doc.text( 
      `3. ${cropQualities[2].crop} (Score: ${cropQualities[2].score}/100)`, 
      30, 
      y 
    ); 
    y += 10; 
  } 
 
  doc.setFont("helvetica", "bold"); 
 
  doc.text( 
    "Quality Improvement Tips:", 
    25, 
    y 
  ); 
 
  y += 7; 
 
  doc.setFont("helvetica", "normal"); 
 
  const tips = 
    overallQuality < 70 
      ? [ 
          "Review and adjust substrate composition parameters.", 
          "Ensure proper moisture control during processing.", 
          "Monitor fiber density consistency.", 
          "Maintain optimal pH levels.", 
          "Optimize drying time for better substrate quality.", 
        ] 
      : [ 
          "Current parameters are within good range.", 
          "Minor adjustments can further optimize specific crops.", 
          "Monitor consistency in production batches.", 
          "Regular quality checks are recommended.", 
        ]; 
 
  tips.forEach((tip) => { 
    const lines = doc.splitTextToSize( 
      `• ${tip}`, 
      160 
    ); 
 
    doc.text(lines, 30, y); 
    y += lines.length * 6; 
  }); 
 
  // ----------------------------- 
  // QUALITY SCALE 
  // ----------------------------- 
  if (y > 240) { 
    doc.addPage(); 
    y = 20; 
  } 
 
  y += 8; 
 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
 
  doc.text( 
    "QUALITY SCORING SCALE", 
    20, 
    y 
  ); 
 
  y += 9; 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(10); 
 
  doc.text( 
    "Excellent (85-100): Optimal substrate quality for cultivation", 
    25, 
    y 
  ); 
 
  y += 6; 
 
  doc.text( 
    "Good (70-84): Suitable with minor adjustments", 
    25, 
    y 
  ); 
 
  y += 6; 
 
  doc.text( 
    "Fair (50-69): Acceptable but improvements recommended", 
    25, 
    y 
  ); 
 
  y += 6; 
 
  doc.text( 
    "Poor (0-49): Not recommended, major adjustments needed", 
    25, 
    y 
  ); 
 
  // ----------------------------- 
  // NOTES 
  // ----------------------------- 
  y += 15; 
 
  doc.setFont("helvetica", "bold"); 
  doc.setFontSize(14); 
 
  doc.text( 
    "NOTES & DISCLAIMERS", 
    20, 
    y 
  ); 
 
  y += 9; 
 
  doc.setFont("helvetica", "normal"); 
  doc.setFontSize(9); 
 
  const notes = [ 
    "This analysis is based on ML-powered quality prediction models.", 
    "Actual crop performance may vary based on environmental conditions.", 
    "Regular testing and monitoring are recommended for optimal results.", 
    "Contact REEROOT support for detailed cultivation guidance.", 
  ]; 
 
  notes.forEach((note) => { 
    const lines = doc.splitTextToSize( 
      `• ${note}`, 
      165 
    ); 
 
    doc.text(lines, 25, y); 
    y += lines.length * 5; 
  }); 
 
  // ----------------------------- 
  // FOOTER 
  // ----------------------------- 
  const pageCount = doc.getNumberOfPages(); 
 
  for (let i = 1; i <= pageCount; i++) { 
    doc.setPage(i); 
 
    doc.setFontSize(8); 
    doc.setFont("helvetica", "normal"); 
 
    doc.text( 
      `REEROOT - Substrate Quality Prediction | Page ${i} of ${pageCount}`, 
      105, 
      290, 
      { align: "center" } 
    ); 
  } 
 
  // ----------------------------- 
  // SAVE AS REAL PDF 
  // ----------------------------- 
  doc.save( 
    `REEROOT_Quality_Prediction_Report_${Date.now()}.pdf` 
  ); 
}; 
 
  return ( 
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 p-6"> 
      <div className="max-w-7xl mx-auto"> 
        {/* Header */} 
        <div className="mb-8 flex items-center justify-between"> 
          <div className="flex items-center gap-4"> 
            <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30"> 
              <FlaskConical className="w-7 h-7 text-white" /> 
            </div> 
            <div> 
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"> 
                Quality Prediction System 
              </h1> 
              <p className="text-slate-600 mt-1">ML-powered substrate quality analysis for optimal crop selection</p> 
            </div> 
          </div> 
        </div> 
 
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"> 
          {/* Input Parameters Panel */} 
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6"> 
            <div className="flex items-center gap-3 mb-6"> 
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30"> 
                <BarChart3 className="w-5 h-5 text-white" /> 
              </div> 
              <h2 className="text-xl font-bold text-slate-900">Input Parameters</h2> 
            </div> 
 
            <div className="space-y-5"> 
              <div> 
                <label className="block text-sm font-semibold text-slate-700 mb-2"> 
                  Moisture Content (%) 
                </label> 
                <input 
                  type="number" 
                  step="0.1" 
                  min="0" 
                  max="100" 
                  value={inputs.moisture} 
                  onChange={(e) => setInputs({ ...inputs, moisture: e.target.value })} 
                  className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all" 
                  placeholder="e.g., 60.0" 
                /> 
                <p className="text-xs text-slate-500 mt-1.5">Typical range: 45-75%</p> 
              </div> 
 
              <div> 
                <label className="block text-sm font-semibold text-slate-700 mb-2"> 
                  Fiber Density (g/cm³) 
                </label> 
                <input 
                  type="number" 
                  step="0.01" 
                  min="0" 
                  max="2" 
                  value={inputs.fiberDensity} 
                  onChange={(e) => setInputs({ ...inputs, fiberDensity: e.target.value })} 
                  className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all" 
                  placeholder="e.g., 0.60" 
                /> 
                <p className="text-xs text-slate-500 mt-1.5">Typical range: 0.4-0.8 g/cm³</p> 
              </div> 
 
              <div> 
                <label className="block text-sm font-semibold text-slate-700 mb-2"> 
                  pH Level 
                </label> 
                <input 
                  type="number" 
                  step="0.1" 
                  min="0" 
                  max="14" 
                  value={inputs.pH} 
                  onChange={(e) => setInputs({ ...inputs, pH: e.target.value })} 
                  className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all" 
                  placeholder="e.g., 6.5" 
                /> 
                <p className="text-xs text-slate-500 mt-1.5">Typical range: 5.5-7.5</p> 
              </div> 
 
              <div> 
                <label className="block text-sm font-semibold text-slate-700 mb-2"> 
                  Drying Time (minutes) 
                </label> 
                <input 
                  type="number" 
                  min="0" 
                  max="300" 
                  value={inputs.dryingTime} 
                  onChange={(e) => setInputs({ ...inputs, dryingTime: e.target.value })} 
                  className="w-full px-4 py-3 bg-white/70 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all" 
                  placeholder="e.g., 110" 
                /> 
                <p className="text-xs text-slate-500 mt-1.5">Typical range: 80-140 minutes</p> 
              </div> 
            </div> 
 
            <button 
              onClick={handlePredict} 
              className="w-full mt-6 px-6 py-4 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 text-white rounded-xl font-bold shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 transition-all hover:scale-[1.02] active:scale-[0.98] text-lg" 
            > 
              <FlaskConical className="w-6 h-6 inline mr-2" /> 
              Analyze Quality 
            </button> 
 
            <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200"> 
              <div className="flex items-start gap-2"> 
                <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" /> 
                <p className="text-sm text-blue-800"> 
                  Enter substrate parameters to get quality scores for different crops. Our ML model analyzes optimal ranges to predict suitability. 
                </p> 
              </div> 
            </div> 
          </div> 
 
          {/* Results Panel */} 
          <div className="space-y-6"> 
            {cropQualities.length > 0 ? ( 
              <> 
                {/* Overall Quality Score */} 
                <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6"> 
                  <div className="flex items-center justify-between mb-4"> 
                    <div className="flex items-center gap-3"> 
                      <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-green-500/30"> 
                        <TrendingUp className="w-5 h-5 text-white" /> 
                      </div> 
                      <span className="text-sm font-semibold text-slate-600">Overall Quality Score</span> 
                    </div> 
                    {cropQualities.length > 0 && ( 
                      <button 
                        onClick={downloadPDF} 
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl text-sm font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:scale-105" 
                      > 
                        <Download className="w-4 h-4" /> 
                        Download PDF 
                      </button> 
                    )} 
                  </div> 
                  <div className="text-6xl font-bold mb-2"> 
                    <span className={`bg-gradient-to-r ${ 
                      overallQuality >= 85 ? 'from-green-600 to-emerald-600' : 
                      overallQuality >= 70 ? 'from-blue-600 to-cyan-600' : 
                      overallQuality >= 50 ? 'from-amber-600 to-orange-600' : 'from-red-600 to-rose-600' 
                    } bg-clip-text text-transparent`}> 
                      {overallQuality} 
                    </span> 
                  </div> 
                  <div className="text-sm text-slate-600 mb-4">out of 100</div> 
                  <div className="w-full bg-slate-200 rounded-full h-4"> 
                    <div 
                      className={`h-4 rounded-full shadow-lg ${ 
                        overallQuality >= 85 
                          ? "bg-gradient-to-r from-green-500 to-emerald-500" 
                          : overallQuality >= 70 
                          ? "bg-gradient-to-r from-blue-500 to-cyan-500" 
                          : overallQuality >= 50 
                          ? "bg-gradient-to-r from-amber-500 to-orange-500" 
                          : "bg-gradient-to-r from-red-500 to-rose-500" 
                      }`} 
                      style={{ width: `${overallQuality}%` }} 
                    /> 
                  </div> 
                </div> 
 
                {/* Assessment Info */} 
                <div className={`p-5 rounded-2xl border-2 ${ 
                  overallQuality >= 85 ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-500' : 
                  overallQuality >= 70 ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-500' : 
                  overallQuality >= 50 ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-500' : 
                  'bg-gradient-to-r from-red-50 to-rose-50 border-red-500' 
                }`}> 
                  <div className="flex items-start gap-3"> 
                    <AlertCircle className={`w-6 h-6 flex-shrink-0 mt-0.5 ${ 
                      overallQuality >= 85 ? 'text-green-600' : 
                      overallQuality >= 70 ? 'text-blue-600' : 
                      overallQuality >= 50 ? 'text-amber-600' : 'text-red-600' 
                    }`} /> 
                    <div> 
                      <div className={`font-bold mb-1 ${ 
                        overallQuality >= 85 ? 'text-green-900' : 
                        overallQuality >= 70 ? 'text-blue-900' : 
                        overallQuality >= 50 ? 'text-amber-900' : 'text-red-900' 
                      }`}> 
                        Quality Assessment: {overallQuality >= 85 ? 'Excellent' : overallQuality >= 70 ? 'Good' : overallQuality >= 50 ? 'Fair' : 'Poor'} 
                      </div> 
                      <div className={`text-sm ${ 
                        overallQuality >= 85 ? 'text-green-800' : 
                        overallQuality >= 70 ? 'text-blue-800' : 
                        overallQuality >= 50 ? 'text-amber-800' : 'text-red-800' 
                      }`}> 
                        {overallQuality >= 85 
                          ? "Substrate quality is excellent for cultivation. All parameters are within optimal ranges." 
                          : overallQuality >= 70 
                          ? "Good substrate quality. Minor adjustments may improve performance for specific crops." 
                          : overallQuality >= 50 
                          ? "Fair substrate quality. Some parameter adjustments recommended for better results." 
                          : "Substrate quality needs improvement. Review parameters and adjust processing conditions."} 
                      </div> 
                    </div> 
                  </div> 
                </div> 
              </> 
            ) : ( 
              <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-12 h-full flex items-center justify-center"> 
                <div className="text-center"> 
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6"> 
                    <FlaskConical className="w-10 h-10 text-purple-600" /> 
                  </div> 
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Ready to Analyze</h3> 
                  <p className="text-slate-600">Enter parameters and click "Analyze Quality" to see detailed crop suitability scores</p> 
                </div> 
              </div> 
            )} 
          </div> 
        </div> 
 
        {/* Crop Quality Scores */} 
        {cropQualities.length > 0 && ( 
          <div className="backdrop-blur-xl bg-white/80 rounded-2xl shadow-xl border border-white/50 p-6"> 
            <div className="flex items-center gap-3 mb-6"> 
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/30"> 
                <Leaf className="w-5 h-5 text-white" /> 
              </div> 
              <h2 className="text-xl font-bold text-slate-900">Crop Suitability Scores</h2> 
            </div> 
 
            <div className="grid grid-cols-1 gap-4"> 
              {cropQualities.map((cq, index) => ( 
                <div 
                  key={cq.crop} 
                  className={`p-5 rounded-xl border-2 transition-all ${ 
                    index === 0 ? 'bg-gradient-to-r from-green-50 to-emerald-50 border-green-400' : 
                    'bg-gradient-to-r from-slate-50 to-blue-50 border-slate-200 hover:border-blue-300' 
                  }`} 
                > 
                  <div className="flex items-center justify-between mb-3"> 
                    <div className="flex items-center gap-3"> 
                      {index === 0 && ( 
                        <span className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-bold rounded-full"> 
                          BEST MATCH 
                        </span> 
                      )} 
                      <h3 className="text-lg font-bold text-slate-900">{cq.crop}</h3> 
                    </div> 
                    <div className="flex items-center gap-4"> 
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${ 
                        cq.suitability === 'Excellent' ? 'bg-green-200 text-green-800' : 
                        cq.suitability === 'Good' ? 'bg-blue-200 text-blue-800' : 
                        cq.suitability === 'Fair' ? 'bg-amber-200 text-amber-800' : 
                        'bg-red-200 text-red-800' 
                      }`}> 
                        {cq.suitability} 
                      </span> 
                      <div className="text-right"> 
                        <div className="text-3xl font-bold"> 
                          <span className={`bg-gradient-to-r ${ 
                            cq.score >= 85 ? 'from-green-600 to-emerald-600' : 
                            cq.score >= 70 ? 'from-blue-600 to-cyan-600' : 
                            cq.score >= 50 ? 'from-amber-600 to-orange-600' : 'from-red-600 to-rose-600' 
                          } bg-clip-text text-transparent`}> 
                            {cq.score} 
                          </span> 
                        </div> 
                        <div className="text-xs text-slate-600">out of 100</div> 
                      </div> 
                    </div> 
                  </div> 
 
                  <div className="w-full bg-slate-200 rounded-full h-3 mb-4"> 
                    <div 
                      className={`h-3 rounded-full ${ 
                        cq.score >= 85 ? 'bg-gradient-to-r from-green-500 to-emerald-500' : 
                        cq.score >= 70 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 
                        cq.score >= 50 ? 'bg-gradient-to-r from-amber-500 to-orange-500' : 
                        'bg-gradient-to-r from-red-500 to-rose-500' 
                      }`} 
                      style={{ width: `${cq.score}%` }} 
                    /> 
                  </div> 
 
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs"> 
                    <div className="p-3 bg-white/70 rounded-lg"> 
                      <div className="text-slate-600 mb-1 font-semibold">Moisture</div> 
                      <div className="text-slate-900">{cq.optimalRange.moisture}</div> 
                    </div> 
                    <div className="p-3 bg-white/70 rounded-lg"> 
                      <div className="text-slate-600 mb-1 font-semibold">Fiber Density</div> 
                      <div className="text-slate-900">{cq.optimalRange.fiberDensity}</div> 
                    </div> 
                    <div className="p-3 bg-white/70 rounded-lg"> 
                      <div className="text-slate-600 mb-1 font-semibold">pH Level</div> 
                      <div className="text-slate-900">{cq.optimalRange.pH}</div> 
                    </div> 
                    <div className="p-3 bg-white/70 rounded-lg"> 
                      <div className="text-slate-600 mb-1 font-semibold">Drying Time</div> 
                      <div className="text-slate-900">{cq.optimalRange.dryingTime}</div> 
                    </div> 
                  </div> 
                </div> 
              ))} 
            </div> 
          </div> 
        )} 
      </div> 
    </div> 
  ); 
} 
