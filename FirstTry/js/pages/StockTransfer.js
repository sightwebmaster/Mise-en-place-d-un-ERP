// Stock Transfer List Page Component
const StockTransfer = () => {
    const [transfers, setTransfers] = React.useState([
        { id: 1, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 2, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 3, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: false },
        { id: 4, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 5, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 6, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: false },
        { id: 7, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 8, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true },
        { id: 9, ref: '001123', date: '12/09/2025 10:30', refProduct: 'HA120_b', labelProd: '125mg HA/bio', dw: 'siteA', origine: 'Ain_drahem', quantity: 200, added: true }
    ]);

    const [filters, setFilters] = React.useState({
        ref: '',
        month: '',
        year: '',
        refProduct: '',
        labelProd: '',
        dw: '',
        origine: '',
        quantity: ''
    });

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const handleToggle = (id) => {
        setTransfers(prev => prev.map(transfer => 
            transfer.id === id ? { ...transfer, added: !transfer.added } : transfer
        ));
    };

    return (
        <div className="stock-transfer-page">
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">List of stock transfert (40)</h1>
                <span className="pagination-info">■ 2|3|4|5| ...</span>
            </div>

            {/* Data Table */}
            <div className="data-table-container">
                {/* Filter Row */}
                <div className="table-filters">
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.ref}
                        onChange={(e) => handleFilterChange('ref', e.target.value)}
                    />
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                        <select 
                            className="table-filter-input"
                            value={filters.month}
                            onChange={(e) => handleFilterChange('month', e.target.value)}
                        >
                            <option value="">Month</option>
                            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'].map((m, i) => (
                                <option key={i} value={i + 1}>{m}</option>
                            ))}
                        </select>
                        <select 
                            className="table-filter-input"
                            value={filters.year}
                            onChange={(e) => handleFilterChange('year', e.target.value)}
                        >
                            <option value="">Year</option>
                            {[2024, 2025, 2026, 2027].map(y => (
                                <option key={y} value={y}>{y}</option>
                            ))}
                        </select>
                    </div>
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.refProduct}
                        onChange={(e) => handleFilterChange('refProduct', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.labelProd}
                        onChange={(e) => handleFilterChange('labelProd', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.dw}
                        onChange={(e) => handleFilterChange('dw', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.origine}
                        onChange={(e) => handleFilterChange('origine', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.quantity}
                        onChange={(e) => handleFilterChange('quantity', e.target.value)}
                    />
                </div>

                {/* Table */}
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ref.</th>
                            <th>date.</th>
                            <th>ref.product</th>
                            <th>label.prod</th>
                            <th>DW.</th>
                            <th>origine</th>
                            <th>quantity</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {transfers.map((transfer) => (
                            <tr key={transfer.id}>
                                <td>{transfer.ref}</td>
                                <td>{transfer.date}</td>
                                <td><a href="#">{transfer.refProduct}</a></td>
                                <td>{transfer.labelProd}</td>
                                <td><a href="#">{transfer.dw}</a></td>
                                <td>{transfer.origine}</td>
                                <td>{transfer.quantity}</td>
                                <td>
                                    <button 
                                        className={`btn ${transfer.added ? 'btn-add' : 'btn-remove'}`}
                                        onClick={() => handleToggle(transfer.id)}
                                    >
                                        {transfer.added ? 'Add' : 'Remove'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
