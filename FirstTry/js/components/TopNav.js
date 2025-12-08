// Top Navigation Component
const TopNav = ({ currentPage, onNavigate }) => {
    const navItems = [
        { id: 'home', icon: 'fas fa-home', label: 'Home' },
        { id: 'users', icon: 'fas fa-users', label: 'Users' },
        { id: 'product-services', icon: 'fas fa-boxes', label: 'Product services' },
        { id: 'traceability', icon: 'fas fa-qrcode', label: 'TRACEABILITY' },
        { id: 'suppliers', icon: 'fas fa-dollar-sign', label: 'Suppliers' },
        { id: 'facturation', icon: 'fas fa-file-invoice', label: 'Facturation' },
        { id: 'banks', icon: 'fas fa-university', label: 'Banks' },
        { id: 'agenda', icon: 'fas fa-calendar-alt', label: 'Agenda' },
        { id: 'tools', icon: 'fas fa-tools', label: 'Tools' }
    ];

    return (
        <div className="top-nav">
            {navItems.map(item => (
                <div 
                    key={item.id}
                    className={`top-nav-item ${currentPage === item.id ? 'active' : ''}`}
                    onClick={() => onNavigate(item.id)}
                >
                    <i className={item.icon}></i>
                    <span>{item.label}</span>
                </div>
            ))}
        </div>
    );
};
