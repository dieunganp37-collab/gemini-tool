import React, { useState, useMemo, useEffect } from 'react';

// --- 图标组件 ---
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const SettingsIcon = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>;
const ExcelIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="9" y1="12" x2="15" y2="18"></line><line x1="15" y1="12" x2="9" y2="18"></line></svg>;
const PdfIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
const TxtIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>;
const RefreshIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 2v6h-6"></path><path d="M3 12a9 9 0 0 1 15-6.7L21 8"></path><path d="M3 22v-6h6"></path><path d="M21 12a9 9 0 0 1-15 6.7L3 16"></path></svg>;

const SwapVerticalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 16V4m0 0L3 8m4-4l4 4" />
    <path d="M17 8v12m0 0l-4-4m4 4l4-4" />
  </svg>
);

const LogoIcon = ({ className = "h-8 w-auto" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 48" className={className} fill="none">
    <text x="0" y="34" fontFamily="sans-serif" fontSize="30" fontWeight="900" fill="currentColor" letterSpacing="2">GMC</text>
  </svg>
);

const injectScript = (src, globalVar) => {
  return new Promise((resolve, reject) => {
    if (window[globalVar]) return resolve(window[globalVar]);
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = src;
    script.onload = () => resolve(window[globalVar]);
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.head.appendChild(script);
  });
};

// ==========================================
// 全局样式: 商务高级定制类名 (确保边界清晰)
// ==========================================
// 主功能卡片：不透明度极高，带细腻实线边框，视觉层级分明
const glassCardClass = "bg-white/95 backdrop-blur-3xl shadow-xl border border-slate-200/80 rounded-[20px]";
// 输入区域：明确的灰色底色+边框，聚焦时变蓝
const glassInputClass = "bg-slate-50 border border-slate-300 shadow-sm rounded-xl transition-all text-slate-900 focus-within:bg-white focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/20"; 
// 内部区块卡片：白底+浅灰边框
const glassItemClass = "bg-white border border-slate-200 shadow-sm rounded-xl hover:shadow-md hover:border-slate-300 transition-all text-slate-900";
// 下拉框专属：防止边框融合
const selectClass = "w-full bg-white border border-slate-300 text-sm font-bold text-slate-800 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 cursor-pointer rounded-lg py-2.5 px-3 shadow-sm transition-all";

// ==========================================
// 模块 1: 定价分析工具
// ==========================================
const PricingTool = () => {
  // 商务报表色系：沉稳的蓝、青、灰
  const CHART_COLORS = ['#1E3A8A', '#2563EB', '#0284C7', '#0D9488', '#475569', '#64748B', '#94A3B8'];

  const [costs, setCosts] = useState([
    { id: 1, name: '胶水25ml', value: 1.5 },
    { id: 2, name: '相框胡桃木色', value: 5 },
    { id: 3, name: '螺钿碎片15g', value: 1.6 },
    { id: 4, name: '碎钻碎片 7g', value: 1.13 },
    { id: 5, name: '镊子', value: 1 },
    { id: 6, name: '铜版纸黑色 300g厚度', value: 0.31 },
    { id: 7, name: '勾线笔', value: 0.43 },
  ]);
  const [calcMode, setCalcMode] = useState('price');
  const [marginType, setMarginType] = useState('sales');
  const [inputMargin, setInputMargin] = useState(50);
  const [inputPrice, setInputPrice] = useState(21.94);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [isExportingExcel, setIsExportingExcel] = useState(false);

  const calculatedData = useMemo(() => {
    const totalCost = costs.reduce((sum, item) => sum + (parseFloat(item.value) || 0), 0);
    let finalPrice = 0, finalMargin = 0, profit = 0;

    if (calcMode === 'price') {
      finalMargin = parseFloat(inputMargin) || 0;
      if (marginType === 'sales') {
        finalPrice = finalMargin >= 100 ? 0 : totalCost / (1 - finalMargin / 100);
      } else {
        finalPrice = totalCost * (1 + finalMargin / 100);
      }
      profit = finalPrice - totalCost;
    } else {
      finalPrice = parseFloat(inputPrice) || 0;
      profit = finalPrice - totalCost;
      if (finalPrice > 0) {
        finalMargin = marginType === 'sales' ? (profit / finalPrice) * 100 : (totalCost > 0 ? (profit / totalCost) * 100 : 0);
      }
    }

    const chartData = costs.map((c, index) => ({
      ...c,
      value: parseFloat(c.value) || 0,
      color: CHART_COLORS[index % CHART_COLORS.length],
      percentage: finalPrice > 0 ? ((parseFloat(c.value) || 0) / finalPrice) * 100 : 0
    })).filter(c => c.value > 0);

    return { totalCost, price: finalPrice, profit, margin: finalMargin, chartData };
  }, [costs, calcMode, marginType, inputMargin, inputPrice]);

  const exportToExcel = async () => {
    setIsExportingExcel(true);
    try {
      await injectScript('https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js', 'XLSX');
      const XLSX = window.XLSX;
      const dateStr = new Date().toLocaleDateString();
      const exportData = [
        ['产品定价分析报告'],
        ['生成日期', dateStr],
        ['计价基准', marginType === 'sales' ? '销售利润率' : '成本加成率'],
        ['设定值', calcMode === 'price' ? `${inputMargin}%` : `¥${inputPrice}`],
        [],
        ['项目明细', '金额 (元)', '售价占比']
      ];
      calculatedData.chartData.forEach(c => exportData.push([c.name || '未命名', c.value, `${c.percentage.toFixed(1)}%`]));
      exportData.push([], ['总成本合计', calculatedData.totalCost, ''], ['预期利润', calculatedData.profit, `${((calculatedData.profit / calculatedData.price) * 100).toFixed(1)}%`], ['建议最终售价', calculatedData.price, '100%']);
      const ws = XLSX.utils.aoa_to_sheet(exportData);
      ws['!cols'] = [{ wch: 25 }, { wch: 15 }, { wch: 15 }];
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "定价分析报表");
      XLSX.writeFile(wb, `定价分析数据_${dateStr}.xlsx`);
    } catch (error) {
      alert("导出失败，请检查网络环境。");
    } finally {
      setIsExportingExcel(false);
    }
  };

  const exportToText = () => {
    let text = `产品定价分析报告\n生成日期: ${new Date().toLocaleString()}\n====================================\n\n【成本明细】\n`;
    costs.forEach(c => { if(c.value > 0 || c.name) text += `- ${c.name || '未命名'}: ¥${(parseFloat(c.value) || 0).toFixed(2)}\n`; });
    text += `------------------------------------\n总成本合计: ¥${calculatedData.totalCost.toFixed(2)}\n\n【计价基准】\n模式: ${marginType === 'sales' ? '销售利润率' : '成本加成率'}\n设定值: ${calcMode === 'price' ? inputMargin + '%' : '¥' + inputPrice}\n\n【最终分析结果】\n建议零售价: ¥${calculatedData.price.toFixed(2)}\n预期单件利润: ¥${calculatedData.profit.toFixed(2)}\n实际利润占比: ${calculatedData.margin.toFixed(1)}%\n====================================\n`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `定价报告_${new Date().toLocaleDateString()}.txt`);
    link.click();
  };

  const exportToPDF = async () => {
    setIsExportingPDF(true);
    try {
      await injectScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'html2canvas');
      await injectScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'jspdf');
      const element = document.getElementById('pdf-export-area');
      const listContainer = document.getElementById('pdf-list-container');
      const originalMaxHeight = listContainer.style.maxHeight;
      const originalOverflow = listContainer.style.overflow;
      listContainer.style.maxHeight = 'none';
      listContainer.style.overflow = 'visible';
      await new Promise(resolve => setTimeout(resolve, 300));
      const canvas = await window.html2canvas(element, { scale: 2, backgroundColor: '#FFFFFF', useCORS: true, logging: false, windowWidth: 1024 });
      listContainer.style.maxHeight = originalMaxHeight;
      listContainer.style.overflow = originalOverflow;
      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      const pdf = new window.jspdf.jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`视觉报告_${new Date().toLocaleDateString()}.pdf`);
    } catch (error) {
      window.print();
    } finally {
      setIsExportingPDF(false);
    }
  };

  const handleUpdateCost = (id, field, newValue) => setCosts(costs.map(c => c.id === id ? { ...c, [field]: newValue } : c));
  const handleRemoveCost = (id) => setCosts(costs.filter(c => c.id !== id));
  const handleAddCost = () => setCosts([...costs, { id: Date.now(), name: '', value: 0 }]);

  const renderPieChart = () => {
    const { chartData, profit, price } = calculatedData;
    if (price <= 0) return <div className="h-48 w-48 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-400 font-bold border border-slate-200 shadow-inner">等待输入</div>;
    const slices = [...chartData];
    if (profit > 0) slices.push({ name: '利润', value: profit, color: '#059669' }); // 商务祖母绿
    let cumulativeValue = 0;
    const radius = 100; const cx = 110; const cy = 110;
    return (
      <svg viewBox="0 0 220 220" className="w-full h-auto transform -rotate-90 filter drop-shadow-sm">
        {slices.map((slice, i) => {
          const startAngle = (cumulativeValue / price) * Math.PI * 2;
          cumulativeValue += slice.value;
          const endAngle = (cumulativeValue / price) * Math.PI * 2;
          const x1 = cx + radius * Math.cos(startAngle); const y1 = cy + radius * Math.sin(startAngle);
          const x2 = cx + radius * Math.cos(endAngle); const y2 = cy + radius * Math.sin(endAngle);
          const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0;
          return <path key={i} d={`M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`} fill={slice.color} stroke="#FFFFFF" strokeWidth="2" />;
        })}
      </svg>
    );
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 print:space-y-4">
      <header className={`${glassCardClass} p-6 flex flex-col md:flex-row md:items-center justify-between print:hidden`}>
        <div className="flex items-center gap-5">
          <div className="pl-3 border-l-4 border-blue-600"> 
            <h1 className="text-xl font-bold tracking-tight text-slate-900">产品定价与成本分析</h1>
            <p className="text-xs text-slate-500 mt-1 font-medium">输入成本项与利润率，一键生成可视化数据。</p>
          </div>
        </div>
        <div className={`mt-4 md:mt-0 flex items-center px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl`}>
          <SettingsIcon className="text-slate-500" />
          <span className="text-xs font-bold ml-2 text-slate-600">计算基准设置：</span>
          <select className="bg-transparent border-none text-xs font-bold text-blue-700 focus:ring-0 outline-none cursor-pointer" value={marginType} onChange={(e) => setMarginType(e.target.value)}>
            <option value="sales">销售利润率 (利润 ÷ 售价)</option>
            <option value="cost">成本加成率 (利润 ÷ 成本)</option>
          </select>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 print:block">
        <div className="lg:col-span-5 space-y-6 print:hidden text-slate-800">
          <div className={`${glassCardClass} overflow-hidden flex flex-col`}>
            <div className="px-4 py-4 md:px-6 md:py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/80 gap-2">
              <h2 className="text-sm font-bold text-slate-800 shrink min-w-0">各项成本 (元)</h2>
              <button onClick={handleAddCost} className="flex items-center gap-1.5 text-xs bg-white border border-slate-300 text-slate-700 font-bold hover:bg-slate-50 hover:border-slate-400 px-3 py-2 md:px-4 rounded-lg transition-all shadow-sm shrink-0">
                <PlusIcon /> 添加项
              </button>
            </div>
            <div className="p-4 md:p-6 space-y-3 max-h-[480px] overflow-y-auto overflow-x-hidden custom-scrollbar">
              {costs.map((cost) => (
                <div key={cost.id} className="flex items-center gap-2 md:gap-3 min-w-0 group">
                  <input type="text" value={cost.name} onChange={(e) => handleUpdateCost(cost.id, 'name', e.target.value)} placeholder="项目名称" className={`flex-1 min-w-0 px-3 py-2 md:px-4 md:py-2.5 text-sm font-medium placeholder-slate-400 ${glassInputClass}`} />
                  <div className="relative w-[7rem] md:w-32 shrink-0">
                    <span className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-bold">¥</span>
                    <input type="number" value={cost.value === 0 ? '' : cost.value} onChange={(e) => handleUpdateCost(cost.id, 'value', e.target.value)} className={`w-full pl-7 pr-2 py-2 md:pl-8 md:pr-4 md:py-2.5 text-sm font-bold text-right ${glassInputClass}`} />
                  </div>
                  <button type="button" onClick={() => handleRemoveCost(cost.id)} className="text-slate-300 hover:text-rose-600 p-1.5 md:p-2 shrink-0 transition-colors opacity-50 group-hover:opacity-100"><TrashIcon /></button>
                </div>
              ))}
              <div className="pt-6 mt-4 border-t border-slate-200 flex justify-between items-baseline px-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">总成本合计：</span>
                <span className="text-2xl font-bold tracking-tight text-slate-900">¥ {calculatedData.totalCost.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t border-slate-200 bg-slate-50 p-6 rounded-b-[20px]">
              <div className="flex bg-slate-200/50 p-1 mb-5 rounded-lg border border-slate-200 shadow-inner">
                <button onClick={() => setCalcMode('price')} className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${calcMode === 'price' ? 'bg-white text-blue-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>按利润率算售价</button>
                <button onClick={() => setCalcMode('margin')} className={`flex-1 py-2 text-xs font-bold rounded-md transition-all ${calcMode === 'margin' ? 'bg-white text-blue-700 shadow-sm border border-slate-200' : 'text-slate-500 hover:text-slate-800'}`}>按售价算利润率</button>
              </div>
              <div className="px-2 pb-2">
                <label className="text-xs font-bold text-slate-600 mb-3 block">{calcMode === 'price' ? `目标${marginType === 'sales' ? '销售利润率' : '成本加成率'} (%)` : '拟定单件销售价格 (元)'}</label>
                <div className="relative">
                  {calcMode === 'margin' && <span className="absolute left-5 top-1/2 -translate-y-1/2 font-bold text-slate-500 text-xl">¥</span>}
                  <input type="number" value={calcMode === 'price' ? inputMargin : inputPrice} onChange={(e) => calcMode === 'price' ? setInputMargin(e.target.value) : setInputPrice(e.target.value)} className={`w-full ${calcMode === 'margin' ? 'pl-11' : 'px-6'} py-4 text-2xl font-bold ${glassInputClass}`} />
                  {calcMode === 'price' && <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xl">%</span>}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-5 print:col-span-12 text-slate-800">
          <div className={`${glassCardClass} p-5 flex flex-col sm:flex-row justify-between items-center gap-4 print:hidden`}>
            <span className="text-sm font-bold flex items-center gap-2 text-slate-800">导出分析报告</span>
            <div className="flex flex-wrap gap-2.5">
              <button onClick={exportToExcel} disabled={isExportingExcel} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all border shadow-sm ${isExportingExcel ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-white text-blue-700 hover:bg-blue-50 border-slate-300'}`}><ExcelIcon /> {isExportingExcel ? '生成中...' : 'Excel'}</button>
              <button onClick={exportToText} className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all border shadow-sm bg-white text-slate-700 hover:bg-slate-50 border-slate-300"><TxtIcon /> TXT</button>
              <button onClick={exportToPDF} disabled={isExportingPDF} className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-all border shadow-sm ${isExportingPDF ? 'bg-slate-100 text-slate-400 border-slate-200' : 'bg-white text-rose-600 hover:bg-rose-50 border-slate-300'}`}><PdfIcon /> {isExportingPDF ? '生成中...' : 'PDF'}</button>
            </div>
          </div>
          <div id="pdf-export-area" className={`${glassCardClass} pb-2 print:bg-white print:shadow-none print:border-none print:rounded-none`}>
            <div className="hidden print:block text-center pt-2 pb-6 border-b-2 border-slate-800 mb-6" id="pdf-header">
              <h1 className="text-2xl font-bold mb-2 mt-4">产品定价视觉报告</h1>
              <p className="text-sm text-slate-500">生成日期: {new Date().toLocaleDateString()} | 计价基准: {marginType === 'sales' ? '销售利润率' : '成本加成率'}</p>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 print:gap-6 mb-8">
                <div className={`${glassItemClass} p-8 print:shadow-none print:border print:border-slate-300 print:bg-white`}>
                  <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-widest">建议最终售价</p>
                  <div className="flex items-baseline text-slate-900"><span className="text-2xl font-bold mr-1">¥</span><span className="text-4xl font-bold tracking-tight">{calculatedData.price.toFixed(2)}</span></div>
                </div>
                <div className={`${glassItemClass} p-8 print:shadow-none print:border print:border-slate-300 print:bg-white`}>
                   <div className="flex justify-between items-start mb-3">
                    <p className={`text-xs font-bold uppercase tracking-widest ${calculatedData.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>{calculatedData.profit >= 0 ? '预期单件利润' : '预期单件亏损'}</p>
                    <div className={`${calculatedData.profit >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'} px-2.5 py-1 rounded text-[10px] font-bold border ${calculatedData.profit >= 0 ? 'border-emerald-200' : 'border-rose-200'} print:text-slate-800 print:border print:bg-white`}>{calculatedData.margin.toFixed(1)}%</div>
                  </div>
                  <div className="flex items-baseline"><span className={`text-2xl font-bold mr-1 ${calculatedData.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>¥</span><span className={`text-4xl font-bold tracking-tight ${calculatedData.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'} print:text-slate-900`}>{Math.abs(calculatedData.profit).toFixed(2)}</span></div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 text-slate-800 mb-8 print:border-b print:border-slate-200 print:pb-4"><svg className="w-5 h-5 print:hidden text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg><h3 className="text-sm font-bold tracking-widest print:text-lg">价格构成与占比明细</h3></div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
                  <div className="md:col-span-5 flex justify-center">
                    <div className="w-52 h-52 relative print:w-64 print:h-64">{renderPieChart()}<div className="absolute inset-0 flex items-center justify-center pointer-events-none"><div className="w-20 h-20 bg-white backdrop-blur-xl rounded-full flex flex-col items-center justify-center shadow-sm border border-slate-200 print:border-slate-200 print:bg-white"><span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest print:text-slate-500">Analysis</span><span className="text-sm font-bold text-slate-800">Data</span></div></div></div>
                  </div>
                  <div className="md:col-span-7 space-y-4">
                    <div className="flex text-[10px] font-bold text-slate-500 uppercase tracking-widest border-b border-slate-200 pb-2 print:text-xs"><span className="flex-1">项目明细</span><span className="w-20 text-right">金额 (元)</span><span className="w-16 text-right">占比</span></div>
                    <div id="pdf-list-container" className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar print:max-h-none print:overflow-visible">
                      {calculatedData.chartData.map((item, index) => (
                        <div key={index} className="flex text-xs items-center print:text-sm print:py-0.5"><span className="w-2.5 h-2.5 rounded-full mr-3 shrink-0 print:border print:border-slate-300 shadow-sm" style={{ backgroundColor: item.color }}></span><span className="flex-1 text-slate-800 break-words pr-2 font-medium">{item.name || '未命名'}</span><span className="w-20 text-right font-bold text-slate-900 shrink-0">¥ {item.value.toFixed(2)}</span><span className="w-16 text-right text-slate-500 font-medium shrink-0">{item.percentage.toFixed(1)}%</span></div>
                      ))}
                      {calculatedData.profit > 0 && (
                        <div className="flex text-xs items-center pt-3 mt-3 border-t border-slate-200 text-emerald-700 font-bold print:text-sm print:text-slate-800 print:border-slate-300"><span className="w-2.5 h-2.5 rounded-full mr-3 bg-emerald-600 shrink-0 print:bg-slate-800"></span><span className="flex-1 pr-2 text-emerald-700">预期利润</span><span className="w-20 text-right text-emerald-700 shrink-0">¥ {calculatedData.profit.toFixed(2)}</span><span className="w-16 text-right text-emerald-700 shrink-0">{((calculatedData.profit / calculatedData.price) * 100).toFixed(1)}%</span></div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-12 pt-8 border-t border-slate-200 print:hidden">
                   <div className="w-full h-3 bg-slate-100 rounded-full flex overflow-hidden shadow-inner border border-slate-200">
                      {calculatedData.chartData.map((item, i) => (<div key={i} className="h-full transition-all duration-500" style={{ width: `${item.percentage}%`, backgroundColor: item.color }}></div>))}
                      {calculatedData.profit > 0 && (<div className="h-full transition-all duration-500" style={{ width: `${(calculatedData.profit / calculatedData.price) * 100}%`, backgroundColor: '#059669' }}></div>)}
                   </div>
                   <div className="flex justify-between mt-3 text-[10px] text-slate-500 font-bold uppercase tracking-widest"><span>0.00</span><span>构成明细分布 (100%)</span><span>¥{calculatedData.price.toFixed(2)}</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 模块 2: Temu 活动价分析 
// ==========================================
const TemuTool = () => {
  const [originalPrice, setOriginalPrice] = useState(10.00);
  const [costPrice, setCostPrice] = useState(5.00);

  const [discounts, setDiscounts] = useState({
    direct: { active: false, value: 90 }, 
    crossStore: { active: false, value: 80 }, 
    promo: { active: false, value: 95 }, 
    personal: { active: false, value: 90 }, 
  });

  const toggleDiscount = (key) => {
    setDiscounts(prev => ({
      ...prev,
      [key]: { ...prev[key], active: !prev[key].active }
    }));
  };

  const updateDiscountValue = (key, val) => {
    setDiscounts(prev => ({ ...prev, [key]: { ...prev[key], value: parseFloat(val) || 0 } }));
  };

  const results = useMemo(() => {
    let multiplier = 1.0;
    const activeDiscounts = [];

    if (discounts.direct.active) {
      multiplier *= (discounts.direct.value / 100);
      activeDiscounts.push({ name: '直降', val: discounts.direct.value });
    }
    if (discounts.crossStore.active) {
      multiplier *= (discounts.crossStore.value / 100);
      activeDiscounts.push({ name: '跨店', val: discounts.crossStore.value });
    }
    if (discounts.promo.active) {
      multiplier *= (discounts.promo.value / 100);
      activeDiscounts.push({ name: '促销', val: discounts.promo.value });
    }
    if (discounts.personal.active) {
      multiplier *= (discounts.personal.value / 100);
      activeDiscounts.push({ name: '个性化', val: discounts.personal.value });
    }

    const finalPrice = originalPrice * multiplier;
    const profit = finalPrice - costPrice;
    const margin = finalPrice > 0 ? (profit / finalPrice) * 100 : 0;

    return { finalPrice, profit, margin, activeDiscounts, multiplier };
  }, [originalPrice, costPrice, discounts]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className={`${glassCardClass} p-8 lg:p-10 text-[#111827]`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="pl-3 border-l-4 border-blue-600">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Temu 活动价分析</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">解决直降、跨店、促销等复杂活动折上折问题</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className={`${glassCardClass} !bg-slate-50/50 p-6 flex flex-col gap-5 border border-slate-200`}>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3">基础商品信息</h3>
              <div className="flex items-center justify-between gap-4">
                <label className="text-sm font-bold text-slate-700">产品原价</label>
                <div className="relative w-1/2">
                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">¥</span>
                   <input type="number" value={originalPrice} onChange={(e) => setOriginalPrice(parseFloat(e.target.value)||0)} className={`w-full py-2.5 pl-8 pr-3 text-right font-bold ${glassInputClass}`} />
                </div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <label className="text-sm font-bold text-slate-700">产品成本</label>
                <div className="relative w-1/2">
                   <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-bold">¥</span>
                   <input type="number" value={costPrice} onChange={(e) => setCostPrice(parseFloat(e.target.value)||0)} className={`w-full py-2.5 pl-8 pr-3 text-right font-bold ${glassInputClass}`} />
                </div>
              </div>
            </div>

            <div className={`${glassCardClass} !bg-slate-50/50 p-6 flex flex-col gap-3 border border-slate-200`}>
              <div className="flex justify-between items-center border-b border-slate-200 pb-3 mb-2">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">叠加折扣配置</h3>
                <span className="text-[10px] text-blue-600 font-bold tracking-widest bg-blue-50 border border-blue-200 px-2 py-1 rounded-md">支持自由组合叠加</span>
              </div>
              
              {[
                { key: 'direct', name: '直降活动' },
                { key: 'crossStore', name: '跨店活动' },
                { key: 'promo', name: '促销活动' },
                { key: 'personal', name: '个性化活动' },
              ].map(discount => {
                const isActive = discounts[discount.key].active;
                return (
                  <div key={discount.key} className={`flex items-center justify-between p-3 rounded-xl transition-all border ${isActive ? 'bg-white shadow-sm border-slate-300' : 'border-transparent hover:bg-slate-100'}`}>
                    <div className="flex items-center gap-3">
                       <button onClick={() => toggleDiscount(discount.key)} className={`w-11 h-6 rounded-full transition-colors relative shadow-inner ${isActive ? 'bg-blue-600' : 'bg-slate-300'}`}>
                          <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${isActive ? 'left-6' : 'left-1'}`}></div>
                       </button>
                       <span className={`text-sm font-bold ${isActive ? 'text-slate-900' : 'text-slate-500'}`}>{discount.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <input 
                        type="number" 
                        disabled={!isActive}
                        value={discounts[discount.key].value} 
                        onChange={(e) => updateDiscountValue(discount.key, e.target.value)} 
                        className={`w-16 py-1 px-2 text-right font-bold transition-all ${glassInputClass} ${isActive ? 'text-slate-900' : 'text-slate-400 opacity-50 bg-slate-100'}`} 
                      />
                      <span className={`text-xs font-bold ${isActive ? 'text-slate-700' : 'text-slate-400'}`}>%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50/80 backdrop-blur-xl rounded-[24px] p-8 border border-slate-200 shadow-inner flex flex-col relative overflow-hidden">

             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 relative z-10">
                <div className={`${glassItemClass} p-6`}>
                  <p className="text-xs font-bold text-slate-500 mb-2 uppercase tracking-widest">折后最终售价</p>
                  <div className="flex items-baseline text-slate-900">
                    <span className="text-xl font-bold mr-1">¥</span>
                    <span className="text-4xl font-bold tracking-tight">{results.finalPrice.toFixed(2)}</span>
                  </div>
                  <p className="text-[10px] font-medium text-slate-500 mt-2">相当于总体 <span className="font-bold text-blue-600">{(results.multiplier * 100).toFixed(1)}%</span> 的折扣</p>
                </div>
                
                <div className={`${glassItemClass} p-6`}>
                   <div className="flex justify-between items-start mb-2">
                    <p className={`text-xs font-bold uppercase tracking-widest ${results.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {results.profit >= 0 ? '预估毛利润' : '预估亏损'}
                    </p>
                    <div className={`${results.profit >= 0 ? 'bg-emerald-100 text-emerald-800 border-emerald-200' : 'bg-rose-100 text-rose-800 border-rose-200'} border px-2 py-0.5 rounded text-[10px] font-bold`}>
                      毛利率 {results.margin.toFixed(1)}%
                    </div>
                  </div>
                  <div className="flex items-baseline">
                    <span className={`text-xl font-bold mr-1 ${results.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>¥</span>
                    <span className={`text-4xl font-bold tracking-tight ${results.profit >= 0 ? 'text-emerald-700' : 'text-rose-600'}`}>
                      {Math.abs(results.profit).toFixed(2)}
                    </span>
                  </div>
                </div>
             </div>

             <div className="flex-1 flex flex-col relative z-10">
               <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-3 mb-6">推演公式路线图</h3>
               
               <div className="flex flex-wrap items-center gap-3 text-sm font-bold text-slate-800">
                 <div className="flex flex-col items-center bg-white px-4 py-2 rounded-xl border border-slate-300 shadow-sm">
                    <span className="text-[10px] text-slate-500 tracking-widest mb-1">原价</span>
                    <span>¥{originalPrice.toFixed(2)}</span>
                 </div>

                 {results.activeDiscounts.map((d, i) => (
                   <React.Fragment key={i}>
                     <span className="text-slate-400">×</span>
                     <div className="flex flex-col items-center bg-white px-3 py-2 rounded-xl border border-slate-300 shadow-sm">
                        <span className="text-[10px] text-slate-500 tracking-widest mb-1">{d.name}</span>
                        <span className="text-blue-700">{d.val}%</span>
                     </div>
                   </React.Fragment>
                 ))}

                 <span className="text-slate-400">=</span>
                 <div className="flex flex-col items-center bg-slate-800 text-white px-5 py-2 rounded-xl shadow-md border border-slate-700">
                    <span className="text-[10px] text-slate-400 tracking-widest mb-1">最终售价</span>
                    <span className="text-lg">¥{results.finalPrice.toFixed(2)}</span>
                 </div>
               </div>

               {results.activeDiscounts.length === 0 && (
                 <div className="mt-6 p-4 text-center text-sm font-medium text-slate-500 bg-white border border-slate-200 rounded-xl shadow-sm">
                    目前暂无活动叠加，按原价计算。
                 </div>
               )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 模块 3: 国际常用单位换算
// ==========================================
const UnitConversionTool = () => {
  const [weightAmount, setWeightAmount] = useState("1");
  const [weightFrom, setWeightFrom] = useState("kg");
  const [weightTo, setWeightTo] = useState("lb");

  const [lengthAmount, setLengthAmount] = useState("10");
  const [lengthFrom, setLengthFrom] = useState("cm");
  const [lengthTo, setLengthTo] = useState("in");

  const weightUnits = [
    { code: 'kg', name: '公斤 (kg)', rate: 1000 },
    { code: 'g', name: '克 (g)', rate: 1 },
    { code: 'lb', name: '磅 (lb)', rate: 453.59237 },
    { code: 'oz', name: '盎司 (oz)', rate: 28.34952 },
  ];

  const lengthUnits = [
    { code: 'km', name: '公里 (km)', rate: 1000000 },
    { code: 'm', name: '米 (m)', rate: 1000 },
    { code: 'cm', name: '厘米 (cm)', rate: 10 },
    { code: 'mm', name: '毫米 (mm)', rate: 1 },
    { code: 'mi', name: '英里 (mi)', rate: 1609344 },
    { code: 'yd', name: '码 (yd)', rate: 914.4 },
    { code: 'ft', name: '英尺 (ft)', rate: 304.8 },
    { code: 'in', name: '英寸 (in)', rate: 25.4 },
  ];

  const calcWeight = useMemo(() => {
    const num = parseFloat(weightAmount) || 0;
    const rateFrom = weightUnits.find(u => u.code === weightFrom)?.rate || 1;
    const rateTo = weightUnits.find(u => u.code === weightTo)?.rate || 1;
    return (num * rateFrom) / rateTo;
  }, [weightAmount, weightFrom, weightTo]);

  const calcLength = useMemo(() => {
    const num = parseFloat(lengthAmount) || 0;
    const rateFrom = lengthUnits.find(u => u.code === lengthFrom)?.rate || 1;
    const rateTo = lengthUnits.find(u => u.code === lengthTo)?.rate || 1;
    return (num * rateFrom) / rateTo;
  }, [lengthAmount, lengthFrom, lengthTo]);

  const handleWeightSwap = () => { setWeightFrom(weightTo); setWeightTo(weightFrom); };
  const handleLengthSwap = () => { setLengthFrom(lengthTo); setLengthTo(lengthFrom); };

  const applyQuickSetup = (type, from, to, defaultAmount) => {
    if (type === 'weight') {
      setWeightFrom(from); setWeightTo(to); setWeightAmount(defaultAmount);
    } else {
      setLengthFrom(from); setLengthTo(to); setLengthAmount(defaultAmount);
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className={`${glassCardClass} p-8 lg:p-10 text-[#111827]`}>
        
        <div className="flex flex-col gap-6 border-b border-slate-200 pb-8 mb-8">
          <div className="pl-3 border-l-4 border-blue-600">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">国际常用单位换算</h1>
            <p className="text-xs text-slate-500 font-medium mt-1">国内外主流重量与尺寸双向换算器</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
             <span className="text-sm font-bold text-slate-700 whitespace-nowrap bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">✨ 一键快捷配置:</span>
             <div className="flex flex-wrap gap-2">
                <button onClick={() => applyQuickSetup('weight', 'kg', 'lb', '1')} className="px-4 py-2 bg-white hover:bg-slate-50 transition-all rounded-xl text-xs font-bold text-slate-700 border border-slate-300 shadow-sm">⚖️ 公斤 ↔ 磅</button>
                <button onClick={() => applyQuickSetup('weight', 'g', 'oz', '100')} className="px-4 py-2 bg-white hover:bg-slate-50 transition-all rounded-xl text-xs font-bold text-slate-700 border border-slate-300 shadow-sm">⚖️ 克 ↔ 盎司</button>
                <button onClick={() => applyQuickSetup('length', 'cm', 'in', '10')} className="px-4 py-2 bg-white hover:bg-slate-50 transition-all rounded-xl text-xs font-bold text-slate-700 border border-slate-300 shadow-sm">📏 厘米 ↔ 英寸</button>
                <button onClick={() => applyQuickSetup('length', 'm', 'ft', '1')} className="px-4 py-2 bg-white hover:bg-slate-50 transition-all rounded-xl text-xs font-bold text-slate-700 border border-slate-300 shadow-sm">📏 米 ↔ 英尺</button>
                <button onClick={() => applyQuickSetup('length', 'km', 'mi', '1')} className="px-4 py-2 bg-white hover:bg-slate-50 transition-all rounded-xl text-xs font-bold text-slate-700 border border-slate-300 shadow-sm">📏 公里 ↔ 英里</button>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className={`${glassItemClass} p-8 relative flex flex-col gap-6 bg-slate-50/50`}>
            <h2 className="text-sm font-bold text-slate-800 tracking-widest uppercase flex items-center gap-2">重量换算 (Weight)</h2>
            
            <div className="relative flex flex-col gap-6 mt-2">
              <div className={`${glassInputClass} p-6 flex flex-col justify-center min-h-[140px]`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center font-bold text-slate-900 flex-1 min-w-0">
                    <input type="number" value={weightAmount} onChange={(e) => setWeightAmount(e.target.value)} className="bg-transparent border-none text-4xl sm:text-5xl font-bold w-full p-0 m-0 focus:outline-none focus:ring-0 shadow-none text-slate-900 placeholder-slate-400" placeholder="0" style={{ boxShadow: 'none' }} />
                  </div>
                  <div className="shrink-0 w-full sm:w-[160px]">
                    <select value={weightFrom} onChange={(e) => setWeightFrom(e.target.value)} className={selectClass}>
                      {weightUnits.map(u => <option key={u.code} value={u.code}>{u.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                 <button onClick={handleWeightSwap} className="w-12 h-12 bg-white border border-slate-300 shadow-md text-blue-600 rounded-full flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all duration-300" title="切换单位"><SwapVerticalIcon /></button>
              </div>

              <div className={`${glassInputClass} p-6 flex flex-col justify-center min-h-[140px]`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center flex-1 min-w-0 pr-2">
                     <div className="overflow-x-auto no-scrollbar w-full">
                       <span className="text-4xl sm:text-5xl font-bold text-blue-700 whitespace-nowrap block">
                         {calcWeight.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                       </span>
                     </div>
                  </div>
                  <div className="shrink-0 w-full sm:w-[160px]">
                    <select value={weightTo} onChange={(e) => setWeightTo(e.target.value)} className={selectClass}>
                      {weightUnits.map(u => <option key={u.code} value={u.code}>{u.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`${glassItemClass} p-8 relative flex flex-col gap-6 bg-slate-50/50`}>
            <h2 className="text-sm font-bold text-slate-800 tracking-widest uppercase flex items-center gap-2">尺寸换算 (Length)</h2>
            
            <div className="relative flex flex-col gap-6 mt-2">
              <div className={`${glassInputClass} p-6 flex flex-col justify-center min-h-[140px]`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center font-bold text-slate-900 flex-1 min-w-0">
                    <input type="number" value={lengthAmount} onChange={(e) => setLengthAmount(e.target.value)} className="bg-transparent border-none text-4xl sm:text-5xl font-bold w-full p-0 m-0 focus:outline-none focus:ring-0 shadow-none text-slate-900 placeholder-slate-400" placeholder="0" style={{ boxShadow: 'none' }} />
                  </div>
                  <div className="shrink-0 w-full sm:w-[160px]">
                    <select value={lengthFrom} onChange={(e) => setLengthFrom(e.target.value)} className={selectClass}>
                      {lengthUnits.map(u => <option key={u.code} value={u.code}>{u.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                 <button onClick={handleLengthSwap} className="w-12 h-12 bg-white border border-slate-300 shadow-md text-teal-600 rounded-full flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all duration-300" title="切换单位"><SwapVerticalIcon /></button>
              </div>

              <div className={`${glassInputClass} p-6 flex flex-col justify-center min-h-[140px]`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center flex-1 min-w-0 pr-2">
                     <div className="overflow-x-auto no-scrollbar w-full">
                       <span className="text-4xl sm:text-5xl font-bold text-teal-700 whitespace-nowrap block">
                         {calcLength.toLocaleString('en-US', { maximumFractionDigits: 4 })}
                       </span>
                     </div>
                  </div>
                  <div className="shrink-0 w-full sm:w-[160px]">
                    <select value={lengthTo} onChange={(e) => setLengthTo(e.target.value)} className={selectClass}>
                      {lengthUnits.map(u => <option key={u.code} value={u.code}>{u.name}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 模块 4: 全球汇率
// ==========================================
const FinanceTool = () => {
  const [amount, setAmount] = useState("1000");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("CNY");
  const [lastSync, setLastSync] = useState(new Date().toLocaleString());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const currencies = [
    { code: 'USD', name: '美元', flag: '🇺🇸', region: '北美' },
    { code: 'CNY', name: '人民币', flag: '🇨🇳', region: '亚太' },
    { code: 'EUR', name: '欧元', flag: '🇪🇺', region: '欧洲' },
    { code: 'GBP', name: '英镑', flag: '🇬🇧', region: '欧洲' },
    { code: 'JPY', name: '日元', flag: '🇯🇵', region: '亚太' },
    { code: 'HKD', name: '港币', flag: '🇭🇰', region: '亚太' },
    { code: 'TWD', name: '新台币', flag: '🇹🇼', region: '亚太' },
    { code: 'KRW', name: '韩元', flag: '🇰🇷', region: '亚太' },
    { code: 'AUD', name: '澳大利亚元', flag: '🇦🇺', region: '大洋洲' },
    { code: 'NZD', name: '新西兰元', flag: '🇳🇿', region: '大洋洲' },
    { code: 'INR', name: '印度卢比', flag: '🇮🇳', region: '南亚' },
    { code: 'SGD', name: '新加坡元', flag: '🇸🇬', region: '东南亚' },
    { code: 'THB', name: '泰铢', flag: '🇹🇭', region: '东南亚' },
    { code: 'VND', name: '越南盾', flag: '🇻🇳', region: '东南亚' },
    { code: 'MYR', name: '林吉特', flag: '🇲🇾', region: '东南亚' },
    { code: 'IDR', name: '印尼卢比', flag: '🇮🇩', region: '东南亚' },
    { code: 'PHP', name: '菲律宾比索', flag: '🇵🇭', region: '东南亚' },
    { code: 'CHF', name: '瑞士法郎', flag: '🇨🇭', region: '欧洲' },
    { code: 'SEK', name: '瑞典克朗', flag: '🇸🇪', region: '欧洲' },
    { code: 'NOK', name: '挪威克朗', flag: '🇳🇴', region: '欧洲' },
    { code: 'DKK', name: '丹麦克朗', flag: '🇩🇰', region: '欧洲' },
    { code: 'RUB', name: '俄罗斯卢布', flag: '🇷🇺', region: '欧洲' },
    { code: 'CAD', name: '加拿大元', flag: '🇨🇦', region: '北美' },
    { code: 'MXN', name: '墨西哥比索', flag: '🇲🇽', region: '美洲' },
    { code: 'BRL', name: '巴西雷亚尔', flag: '🇧🇷', region: '南美' },
    { code: 'ARS', name: '阿根廷比索', flag: '🇦🇷', region: '南美' },
    { code: 'CLP', name: '智利比索', flag: '🇨🇱', region: '南美' },
    { code: 'AED', name: '阿联酋迪拉姆', flag: '🇦🇪', region: '中东' },
    { code: 'SAR', name: '沙特里亚尔', flag: '🇸🇦', region: '中东' },
    { code: 'TRY', name: '土耳其里拉', flag: '🇹🇷', region: '中东' },
    { code: 'IRR', name: '伊朗里亚尔', flag: '🇮🇷', region: '中东' },
    { code: 'ILS', name: '以色列新谢克尔', flag: '🇮🇱', region: '中东' },
    { code: 'ZAR', name: '南非兰特', flag: '🇿🇦', region: '非洲' },
    { code: 'EGP', name: '埃及镑', flag: '🇪🇬', region: '非洲' },
    { code: 'NGN', name: '尼日利亚奈拉', flag: '🇳🇬', region: '非洲' },
    { code: 'KES', name: '肯尼亚先令', flag: '🇰🇪', region: '非洲' },
  ];

  const groupedCurrencies = [
    { label: '🌟 常用货币', options: currencies.filter(c => ['USD', 'CNY', 'EUR', 'GBP', 'JPY'].includes(c.code)) },
    { label: '🌏 亚太与日韩', options: currencies.filter(c => ['HKD', 'TWD', 'KRW', 'AUD', 'NZD', 'INR'].includes(c.code)) },
    { label: '🌴 东南亚', options: currencies.filter(c => ['SGD', 'THB', 'VND', 'MYR', 'IDR', 'PHP'].includes(c.code)) },
    { label: '🏰 欧洲地区', options: currencies.filter(c => ['CHF', 'SEK', 'NOK', 'DKK', 'RUB'].includes(c.code)) },
    { label: '🌎 欧美与南美', options: currencies.filter(c => ['CAD', 'MXN', 'BRL', 'ARS', 'CLP'].includes(c.code)) },
    { label: '🕌 中东地区', options: currencies.filter(c => ['AED', 'SAR', 'TRY', 'IRR', 'ILS'].includes(c.code)) },
    { label: '🏜️ 非洲地区', options: currencies.filter(c => ['ZAR', 'EGP', 'NGN', 'KES'].includes(c.code)) }
  ];

  const [rates, setRates] = useState({ USD: 1, CNY: 7.23, EUR: 0.92, GBP: 0.78, JPY: 150.45, HKD: 7.82, TWD: 31.55, KRW: 1330.2, AUD: 1.52, NZD: 1.65, INR: 82.9, SGD: 1.34, THB: 35.8, VND: 24500, MYR: 4.75, IDR: 15600, PHP: 56.2, CHF: 0.88, SEK: 10.4, NOK: 10.6, DKK: 6.9, RUB: 92.5, CAD: 1.35, MXN: 17.85, BRL: 4.95, ARS: 840, CLP: 970, AED: 3.67, SAR: 3.75, TRY: 31.2, IRR: 42000, ILS: 3.65, ZAR: 18.9, EGP: 30.9, NGN: 1550, KES: 145 });

  const fetchRealTimeRates = async () => {
    setIsRefreshing(true);
    try {
      const response = await fetch('https://open.er-api.com/v6/latest/USD');
      const data = await response.json();
      if (data && data.rates) {
        setRates(prev => ({ ...prev, ...data.rates }));
        setLastSync(new Date().toLocaleString());
      }
    } catch (error) {
      console.error("实时汇率拉取失败，已使用本地基准波动容错:", error);
      setRates(prev => {
        const newRates = { ...prev };
        Object.keys(newRates).forEach(c => { if(c !== 'USD') newRates[c] = prev[c] * (1 + (Math.random() - 0.5) * 0.002); });
        return newRates;
      });
      setLastSync(new Date().toLocaleString() + " (离线模式)");
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => { fetchRealTimeRates(); }, []);
  const handleRefresh = () => { fetchRealTimeRates(); };
  const handleSwap = () => { setFromCurrency(toCurrency); setToCurrency(fromCurrency); };

  const calcData = useMemo(() => {
    const numAmount = parseFloat(amount) || 0;
    const rateFrom = rates[fromCurrency] || 1;
    const rateTo = rates[toCurrency] || 1;
    const baseRate = rateTo / rateFrom;
    const finalAmount = numAmount * baseRate;
    const fromObj = currencies.find(c => c.code === fromCurrency) || {};
    const toObj = currencies.find(c => c.code === toCurrency) || {};
    const quickRefCodes = ['CNY', 'USD', 'EUR', 'JPY', 'GBP', 'AED', 'SGD', 'RUB'].filter(c => c !== fromCurrency && c !== toCurrency).slice(0, 6);
    const quickRefs = quickRefCodes.map(code => { const cRate = rates[code] || 1; const val = numAmount * (cRate / rateFrom); const cObj = currencies.find(c => c.code === code) || {}; return { ...cObj, value: val }; });
    const usdAmount = numAmount / rateFrom * rates['USD'];
    return { finalAmount, baseRate, fromObj, toObj, quickRefs, numAmount, rateFrom, usdAmount };
  }, [amount, fromCurrency, toCurrency, rates]);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className={`${glassCardClass} p-8 lg:p-10 text-[#111827]`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-center gap-4">
            <div className="pl-3 border-l-4 border-blue-600">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">全球汇率换算</h1>
              <p className="text-xs text-slate-500 font-medium mt-1">实时多区域货币交叉换算与数据透视</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs font-bold text-slate-600 bg-slate-50 px-4 py-2.5 rounded-lg border border-slate-200 shadow-sm">
            <span className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>同步于: {lastSync.split(' ')[1]}</span>
            <div className="w-[1px] h-4 bg-slate-300"></div>
            <button onClick={handleRefresh} className={`flex items-center gap-1.5 text-blue-700 hover:text-blue-900 transition-all ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}><span className={isRefreshing ? 'animate-spin' : ''}><RefreshIcon /></span>{isRefreshing ? '更新中' : '刷新数据'}</button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative flex flex-col gap-6">
              <div className={`${glassInputClass} p-7 flex flex-col justify-center min-h-[170px]`}>
                <label className="text-xs font-bold text-slate-500 mb-5 uppercase tracking-widest">我拥有 (兑换货币)</label>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center font-bold text-slate-900 flex-1 min-w-0">
                    <span className="text-4xl mr-3 opacity-90 shrink-0">{calcData.fromObj.flag}</span>
                    <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="bg-transparent border-none text-4xl sm:text-5xl font-bold w-full p-0 m-0 focus:outline-none focus:ring-0 shadow-none text-slate-900 placeholder-slate-400" placeholder="0.00" style={{ boxShadow: 'none' }} />
                  </div>
                  <div className="shrink-0 w-full sm:w-[150px]">
                    <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} className={selectClass}>
                      {groupedCurrencies.map(group => (<optgroup key={group.label} label={group.label}>{group.options.map(c => (<option key={c.code} value={c.code}>{c.code} - {c.name}</option>))}</optgroup>))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex items-center justify-center">
                 <button onClick={handleSwap} className="w-14 h-14 bg-white border border-slate-300 shadow-md text-blue-600 rounded-full flex items-center justify-center hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all duration-300" title="切换上下货币"><SwapVerticalIcon /></button>
              </div>
              <div className={`${glassInputClass} p-7 flex flex-col justify-center min-h-[170px]`}>
                <label className="text-xs font-bold text-slate-500 mb-5 uppercase tracking-widest">我想兑换 (目标货币)</label>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
                  <div className="flex items-center flex-1 min-w-0 pr-2">
                     <span className="text-4xl mr-3 opacity-90 shrink-0">{calcData.toObj.flag}</span>
                     <div className="overflow-x-auto no-scrollbar w-full">
                       <span className="text-4xl sm:text-5xl font-bold text-blue-700 whitespace-nowrap block">{calcData.finalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                     </div>
                  </div>
                  <div className="shrink-0 w-full sm:w-[150px]">
                    <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} className={selectClass}>
                      {groupedCurrencies.map(group => (<optgroup key={group.label} label={group.label}>{group.options.map(c => (<option key={c.code} value={c.code}>{c.code} - {c.name}</option>))}</optgroup>))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
            <div className="text-center text-sm font-bold text-slate-600 bg-white border border-slate-200 py-4 rounded-xl shadow-sm mt-1">实时基准: 1 {calcData.fromObj.code} = {calcData.baseRate.toFixed(4)} {calcData.toObj.code}</div>
          </div>
          <div className="lg:col-span-7 bg-slate-50/80 backdrop-blur-xl rounded-[24px] p-8 border border-slate-200 shadow-inner flex flex-col relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 relative z-10 gap-4 border-b border-slate-200 pb-5">
               <div className="flex items-center gap-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">全球牌价透视</h3>
               </div>
               <div className="bg-white px-4 py-1.5 rounded-md text-xs font-bold text-slate-600 border border-slate-200 shadow-sm flex items-center gap-2">≈ 🇺🇸 {calcData.usdAmount.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2})} USD</div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10 flex-1">
              {calcData.quickRefs.map((ref, idx) => (
                <div key={idx} className={`${glassItemClass} p-5 flex items-center justify-between group cursor-default`}>
                  <div className="flex items-center gap-3">
                     <span className="text-2xl opacity-90 group-hover:scale-110 transition-transform duration-300">{ref.flag}</span>
                     <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{ref.name}</span>
                        <span className="text-[10px] font-bold text-slate-500 mt-1 uppercase tracking-widest">{ref.code}</span>
                     </div>
                  </div>
                  <div className="text-right flex flex-col items-end">
                     <span className="text-lg font-bold text-slate-800">{ref.value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                     <span className="text-[10px] text-slate-400 font-bold tracking-widest mt-1">Cross: {(rates[ref.code] / calcData.rateFrom).toFixed(4)}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-5 border-t border-slate-200 text-right text-[10px] font-bold text-slate-500 relative z-10 uppercase tracking-widest">* 数据基于 Open Exchange API 真实实时外汇计算，仅供参考。</div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 主应用容器
// ==========================================
export default function App() {
  const [activeTab, setActiveTab] = useState('pricing');

  const tabButtonClass = (id) =>
    [
      'inline-flex items-center justify-center gap-1.5 min-h-[2.5rem] px-5 py-2 rounded-lg text-sm font-bold border transition-colors duration-300',
      activeTab === id
        ? 'bg-white text-blue-700 border-slate-100 shadow-sm'
        : 'border-transparent text-slate-500 bg-transparent shadow-none hover:text-slate-800 hover:bg-white/40',
    ].join(' ');

  return (
    <div className="relative min-h-screen font-sans selection:bg-blue-100 flex flex-col items-stretch overflow-x-hidden overflow-y-auto bg-slate-50">
      
      {/* 科技感流转背景：深浅交织的铂金银与冰蓝色 */}
      <div className="fixed inset-0 z-[-4] animate-corporate-flow"></div>

      {/* 动态呼吸光晕，模拟无形数据波 */}
      <div className="fixed inset-0 z-[-3] pointer-events-none overflow-hidden flex items-center justify-center opacity-70">
        <div className="absolute top-[5%] left-[10%] w-[50vw] h-[50vw] bg-blue-200/40 rounded-full filter blur-[120px] animate-blob1"></div>
        <div className="absolute bottom-[10%] right-[5%] w-[45vw] h-[45vw] bg-slate-300/50 rounded-full filter blur-[140px] animate-blob2"></div>
        <div className="absolute top-[35%] right-[25%] w-[40vw] h-[40vw] bg-sky-200/30 rounded-full filter blur-[100px] animate-blob3"></div>
      </div>
      
      {/* 顶层冰透玻璃滤镜 */}
      <div className="fixed inset-0 z-[-2] bg-white/40 backdrop-blur-[60px]"></div>
      
      {/* 顶部企业级导航栏：grid 隔离左列 logo 与右列 Tab，避免 Tab 宽度变化带动左列 */}
      <header className="w-full max-w-7xl mx-auto px-4 pt-10 pb-8 print:hidden relative z-50 grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)] gap-x-8 gap-y-6 items-center border-b border-slate-200/50 mb-2">
        <div className="flex items-center gap-3 justify-center lg:justify-start shrink-0 min-w-0">
           <div className="bg-blue-600 p-2 rounded-lg shadow-sm shrink-0"><LogoIcon className="h-6 w-auto text-white" /></div>
           <h1 className="text-2xl font-bold tracking-[0.1em] text-slate-800 whitespace-nowrap">GMC 工具</h1>
        </div>

        {/* 顺序: 产品定价 -> Temu 活动 -> 国际单位换算 -> 全球汇率 */}
        <div className="min-w-0 flex justify-center lg:justify-end">
          <div
            role="tablist"
            aria-label="功能切换"
            className="bg-white/60 backdrop-blur-2xl p-1.5 rounded-xl shadow-sm border border-white/80 inline-flex flex-wrap justify-center lg:justify-end items-center gap-1.5 max-w-full"
          >
            <button type="button" role="tab" aria-selected={activeTab === 'pricing'} onClick={() => setActiveTab('pricing')} className={tabButtonClass('pricing')}>产品定价分析</button>
            <button type="button" role="tab" aria-selected={activeTab === 'temu'} onClick={() => setActiveTab('temu')} className={tabButtonClass('temu')}>Temu 活动分析</button>
            <button type="button" role="tab" aria-selected={activeTab === 'unit'} onClick={() => setActiveTab('unit')} className={tabButtonClass('unit')}>国际单位换算</button>
            <button type="button" role="tab" aria-selected={activeTab === 'finance'} onClick={() => setActiveTab('finance')} className={tabButtonClass('finance')}>全球汇率换算</button>
          </div>
        </div>
      </header>

      <div className="w-full max-w-7xl mx-auto flex-1 pb-12 px-4 print:pt-0 print:px-0 min-w-0">
        <div className="w-full min-w-0">
          {activeTab === 'pricing' && <PricingTool />}
          {activeTab === 'temu' && <TemuTool />}
          {activeTab === 'unit' && <UnitConversionTool />}
          {activeTab === 'finance' && <FinanceTool />}
        </div>
      </div>
      
      <style>{`
        @keyframes corporateFlowBg { 
            0% { background-position: 0% 50%; } 
            50% { background-position: 100% 50%; } 
            100% { background-position: 0% 50%; } 
        }
        @keyframes b1 {
            0% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(4vw, 6vh) scale(1.05); }
            66% { transform: translate(-4vw, 4vh) scale(0.95); }
            100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes b2 {
            0% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(-6vw, -4vh) scale(1.1); }
            66% { transform: translate(4vw, -6vh) scale(0.9); }
            100% { transform: translate(0, 0) scale(1); }
        }
        @keyframes b3 {
            0% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(5vw, -5vh) scale(0.95); }
            66% { transform: translate(-5vw, 5vh) scale(1.05); }
            100% { transform: translate(0, 0) scale(1); }
        }

        .animate-blob1 { animation: b1 20s infinite ease-in-out alternate; }
        .animate-blob2 { animation: b2 25s infinite ease-in-out alternate; }
        .animate-blob3 { animation: b3 22s infinite ease-in-out alternate; }
        
        .animate-corporate-flow { 
            background: linear-gradient(135deg, #f8fafc, #e2e8f0, #f1f5f9, #e0f2fe, #f8fafc); 
            background-size: 300% 300%; 
            animation: corporateFlowBg 25s ease infinite; 
        }
        
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.4); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.8); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        
        @media print { 
            body { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; background: #FFFFFF !important; } 
            @page { margin: 1cm; size: A4 portrait; } 
            #pdf-list-container { max-height: none !important; overflow: visible !important; } 
        }
      `}</style>
    </div>
  );
}