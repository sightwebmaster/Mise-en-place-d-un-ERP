// Sidebar Component
const Sidebar = ({ currentPage, onNavigate }) => {
    const [expandedSections, setExpandedSections] = React.useState({
        product: true,
        services: false,
        datawarehouse: false
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <div className="logo-icon">
                    <i className="fas fa-cog" style={{ color: 'white' }}></i>
                </div>
                <h2>ERP</h2>
            </div>

            <div className="sidebar-search">
                <button>
                    <i className="fas fa-search"></i>
                    Search /
                </button>
            </div>

            <nav className="sidebar-nav">
                {/* Product Section */}
                <div className="nav-section">
                    <div 
                        className={`nav-section-header ${expandedSections.product ? 'expanded' : ''}`}
                        onClick={() => toggleSection('product')}
                    >
                        <i className="fas fa-box"></i>
                        <span>Product</span>
                        <i className="fas fa-chevron-right arrow"></i>
                    </div>
                    <div className={`nav-items ${expandedSections.product ? 'show' : ''}`}>
                        <div className="nav-item active">New product</div>
                        <div className="nav-item">List of products</div>
                        <div className="nav-item">Stocks</div>
                        <div className="nav-item">Stocks per unit</div>
                        <div className="nav-item">Categories</div>
                        <div className="nav-item">Statistics</div>
                    </div>
                </div>

                {/* Services Section */}
                <div className="nav-section">
                    <div 
                        className={`nav-section-header ${expandedSections.services ? 'expanded' : ''}`}
                        onClick={() => toggleSection('services')}
                    >
                        <i className="fas fa-cogs"></i>
                        <span>Services</span>
                        <i className="fas fa-chevron-right arrow"></i>
                    </div>
                    <div className={`nav-items ${expandedSections.services ? 'show' : ''}`}>
                        <div className="nav-item">New service</div>
                        <div className="nav-item">List of services</div>
                        <div className="nav-item">Categories</div>
                        <div className="nav-item">Statistics</div>
                    </div>
                </div>

                {/* Datawarehouse Section */}
                <div className="nav-section">
                    <div 
                        className={`nav-section-header ${expandedSections.datawarehouse ? 'expanded' : ''}`}
                        onClick={() => toggleSection('datawarehouse')}
                    >
                        <i className="fas fa-warehouse"></i>
                        <span>Datawarehouse</span>
                        <i className="fas fa-chevron-right arrow"></i>
                    </div>
                    <div className={`nav-items ${expandedSections.datawarehouse ? 'show' : ''}`}>
                        <div className="nav-item">New warehouse</div>
                        <div className="nav-item">List of WH</div>
                        <div 
                            className={`nav-item ${currentPage === 'stock-transfer' ? 'active' : ''}`}
                            onClick={() => onNavigate('stock-transfer')}
                        >
                            Stock transfert
                        </div>
                        <div className="nav-item">Statistics</div>
                    </div>
                </div>
            </nav>
        </div>
    );
};
