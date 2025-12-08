// Traceability Page Component
const Traceability = () => {
    const stockChartRef = React.useRef(null);
    const evolutionChartRef = React.useRef(null);
    const flowChartRef = React.useRef(null);
    const batchChartRef = React.useRef(null);
    
    const stockChartInstance = React.useRef(null);
    const evolutionChartInstance = React.useRef(null);
    const flowChartInstance = React.useRef(null);
    const batchChartInstance = React.useRef(null);

    // KPI Data
    const kpiData = [
        { icon: 'fas fa-box', iconClass: 'blue', value: '1,247', label: 'Total Products Tracked', change: '+12%', positive: true },
        { icon: 'fas fa-layer-group', iconClass: 'blue', value: '3,892', label: 'Total Batches', change: '+8%', positive: true },
        { icon: 'fas fa-exchange-alt', iconClass: 'green', value: '156', label: 'Movements Today', change: '+24%', positive: true },
        { icon: 'fas fa-clipboard-check', iconClass: 'purple', value: '23', label: 'Pending Quality Checks', change: '-15%', positive: false },
        { icon: 'fas fa-clock', iconClass: 'orange', value: '4.2 days', label: 'Avg Lead Time', change: '-8%', positive: false },
        { icon: 'fas fa-bullseye', iconClass: 'teal', value: '98.5%', label: 'Stock Accuracy', change: '+2%', positive: true }
    ];

    React.useEffect(() => {
        // Destroy existing charts before creating new ones
        if (stockChartInstance.current) stockChartInstance.current.destroy();
        if (evolutionChartInstance.current) evolutionChartInstance.current.destroy();
        if (flowChartInstance.current) flowChartInstance.current.destroy();
        if (batchChartInstance.current) batchChartInstance.current.destroy();

        // Stock by Category Chart
        const stockCtx = stockChartRef.current.getContext('2d');
        stockChartInstance.current = new Chart(stockCtx, {
            type: 'bar',
            data: {
                labels: ['Raw materials', 'Components', 'Finished products', 'Packaging', 'Tools'],
                datasets: [{
                    label: 'Stock By category',
                    data: [4500, 3200, 2800, 1200, 600],
                    backgroundColor: '#1e3a5f'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 5000
                    }
                }
            }
        });

        // Stock Evolution Chart
        const evolutionCtx = evolutionChartRef.current.getContext('2d');
        evolutionChartInstance.current = new Chart(evolutionCtx, {
            type: 'line',
            data: {
                labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Stock Evolution',
                    data: [12000, 13500, 14000, 15000, 14500, 16000],
                    borderColor: '#1e3a5f',
                    backgroundColor: 'transparent',
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: '#fff',
                    pointBorderColor: '#1e3a5f',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 4000,
                        max: 20000
                    }
                }
            }
        });

        // Traceability Flow Summary Chart
        const flowCtx = flowChartRef.current.getContext('2d');
        flowChartInstance.current = new Chart(flowCtx, {
            type: 'bar',
            data: {
                labels: [
                    'Suppliers → Warehouse A',
                    'Suppliers → Warehouse B',
                    'Warehouse A → Production',
                    'Warehouse B → Production',
                    'Production → Warehouse C',
                    'Warehouse C → Customers'
                ],
                datasets: [{
                    label: 'Traceability Flow Summary',
                    data: [850, 620, 750, 580, 1200, 980],
                    backgroundColor: '#1e3a5f'
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 2000
                    }
                }
            }
        });

        // Top 10 Batches Chart
        const batchCtx = batchChartRef.current.getContext('2d');
        batchChartInstance.current = new Chart(batchCtx, {
            type: 'bar',
            data: {
                labels: [
                    'BATCH-2024-1245',
                    'BATCH-2024-1198',
                    'BATCH-2024-1267',
                    'BATCH-2024-1156',
                    'BATCH-2024-1289',
                    'BATCH-2024-1134',
                    'BATCH-2024-1223',
                    'BATCH-2024-1178',
                    'BATCH-2024-1201',
                    'BATCH-2024-1167'
                ],
                datasets: [{
                    label: 'Top 10 Batches by Movements',
                    data: [89, 76, 68, 62, 58, 54, 49, 45, 42, 38],
                    backgroundColor: '#1e3a5f'
                }]
            },
            options: {
                indexAxis: 'y',
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                scales: {
                    x: {
                        beginAtZero: true,
                        max: 100
                    }
                }
            }
        });

        // Cleanup on unmount
        return () => {
            if (stockChartInstance.current) stockChartInstance.current.destroy();
            if (evolutionChartInstance.current) evolutionChartInstance.current.destroy();
            if (flowChartInstance.current) flowChartInstance.current.destroy();
            if (batchChartInstance.current) batchChartInstance.current.destroy();
        };
    }, []);

    return (
        <div className="traceability-page">
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">Traceability</h1>
                <span className="pagination-info">■ 2|3|4|5| ...</span>
            </div>

            {/* Search Bar */}
            <div className="search-bar">
                <input type="text" placeholder="Search products or batch" />
                <i className="fas fa-search"></i>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                {kpiData.map((kpi, index) => (
                    <div className="kpi-card" key={index}>
                        <div className="kpi-header">
                            <div className={`kpi-icon ${kpi.iconClass}`}>
                                <i className={kpi.icon}></i>
                            </div>
                            <span className={`kpi-change ${kpi.positive ? 'positive' : 'negative'}`}>
                                {kpi.change}
                            </span>
                        </div>
                        <div className="kpi-value">{kpi.value}</div>
                        <div className="kpi-label">{kpi.label}</div>
                    </div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="charts-grid">
                <div className="chart-card">
                    <div className="chart-container">
                        <canvas ref={stockChartRef}></canvas>
                    </div>
                </div>
                <div className="chart-card">
                    <div className="chart-container">
                        <canvas ref={evolutionChartRef}></canvas>
                    </div>
                </div>
            </div>

            {/* Charts Row 2 */}
            <div className="charts-row">
                <div className="chart-card">
                    <div className="chart-container">
                        <canvas ref={flowChartRef}></canvas>
                    </div>
                </div>
                <div className="chart-card">
                    <div className="chart-container">
                        <canvas ref={batchChartRef}></canvas>
                    </div>
                </div>
            </div>
        </div>
    );
};
