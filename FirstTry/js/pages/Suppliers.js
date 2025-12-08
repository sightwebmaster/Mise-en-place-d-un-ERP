// Suppliers List Page Component
const Suppliers = ({ onNavigate }) => {
    const [suppliers, setSuppliers] = React.useState([
        { id: 'SUP-001', name: 'Alpha Foods Supply', phone: '+216 71 234 567', email: 'contact@alphafoods.tn', address: 'Tunis, Tunisia', type: 'Food Products', status: 'Active' },
        { id: 'SUP-002', name: 'GreenFarm Distributors', phone: '+216 73 456 789', email: 'sales@greenfarm.tn', address: 'Sousse, Tunisia', type: 'Agricultural Products', status: 'Active' },
        { id: 'SUP-003', name: 'FreshPack Solutions', phone: '+216 70 112 334', email: 'info@freshpack.com', address: 'Ariana, Tunisia', type: 'Packaging Materials', status: 'Active' },
        { id: 'SUP-004', name: 'MedOil Traders', phone: '+216 72 998 445', email: 'support@medoil.tn', address: 'Sfax, Tunisia', type: 'Cooking Oils', status: 'Inactive' },
        { id: 'SUP-005', name: 'SmartTech Supplies', phone: '+216 71 665 221', email: 'contact@smarttech.tn', address: 'Manouba, Tunisia', type: 'IT & Equipment', status: 'Active' },
        { id: 'SUP-006', name: 'PureWater Providers', phone: '+216 75 443 210', email: 'hello@purewater.tn', address: 'Kairouan, Tunisia', type: 'Water & Beverages', status: 'Active' },
        { id: 'SUP-007', name: 'SafeClean Products', phone: '+216 74 889 776', email: 'orders@safeclean.tn', address: 'Gabès, Tunisia', type: 'Cleaning Products', status: 'Active' },
        { id: 'SUP-008', name: 'AgroTun Export', phone: '+216 73 221 998', email: 'export@agrotun.tn', address: 'Monastir, Tunisia', type: 'Agricultural Export', status: 'Inactive' },
        { id: 'SUP-009', name: 'QuickLogistics SARL', phone: '+216 71 900 456', email: 'export@agrotun.tn', address: 'Ben Arous, Tunisia', type: 'Logistics Services', status: 'Active' }
    ]);

    const [filters, setFilters] = React.useState({
        id: '',
        name: '',
        phone: '',
        email: '',
        address: '',
        type: '',
        status: ''
    });

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({ ...prev, [field]: value }));
    };

    const filteredSuppliers = suppliers.filter(supplier => {
        return (
            supplier.id.toLowerCase().includes(filters.id.toLowerCase()) &&
            supplier.name.toLowerCase().includes(filters.name.toLowerCase()) &&
            supplier.phone.toLowerCase().includes(filters.phone.toLowerCase()) &&
            supplier.email.toLowerCase().includes(filters.email.toLowerCase()) &&
            supplier.address.toLowerCase().includes(filters.address.toLowerCase()) &&
            supplier.type.toLowerCase().includes(filters.type.toLowerCase()) &&
            supplier.status.toLowerCase().includes(filters.status.toLowerCase())
        );
    });

    const handleRequest = (supplierId) => {
        onNavigate('supplier-request');
    };

    return (
        <div className="suppliers-page">
            {/* Page Header */}
            <div className="page-header">
                <h1 className="page-title">List of Suppliers ({suppliers.length})</h1>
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
                        value={filters.id}
                        onChange={(e) => handleFilterChange('id', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.name}
                        onChange={(e) => handleFilterChange('name', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.phone}
                        onChange={(e) => handleFilterChange('phone', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.email}
                        onChange={(e) => handleFilterChange('email', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.address}
                        onChange={(e) => handleFilterChange('address', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.type}
                        onChange={(e) => handleFilterChange('type', e.target.value)}
                    />
                    <input 
                        type="text" 
                        className="table-filter-input" 
                        placeholder=""
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                    />
                    <button className="btn btn-primary">Add</button>
                </div>

                {/* Table */}
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Supplier ID.</th>
                            <th>Name</th>
                            <th>Phone Number</th>
                            <th>Email Address</th>
                            <th>Address</th>
                            <th>Type</th>
                            <th>Status</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredSuppliers.map((supplier) => (
                            <tr key={supplier.id}>
                                <td>{supplier.id}</td>
                                <td>{supplier.name}</td>
                                <td><a href={`tel:${supplier.phone}`}>{supplier.phone}</a></td>
                                <td>{supplier.email}</td>
                                <td><a href="#">{supplier.address}</a></td>
                                <td>{supplier.type}</td>
                                <td>
                                    <span className={`status-badge ${supplier.status.toLowerCase()}`}>
                                        {supplier.status}
                                    </span>
                                </td>
                                <td>
                                    <button 
                                        className="btn btn-danger"
                                        onClick={() => handleRequest(supplier.id)}
                                    >
                                        request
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
