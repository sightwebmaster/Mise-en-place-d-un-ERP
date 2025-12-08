// Main App Component
const App = () => {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [currentPage, setCurrentPage] = React.useState('traceability');

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    const handleNavigate = (page) => {
        setCurrentPage(page);
    };

    // Render Login Page if not logged in
    if (!isLoggedIn) {
        return <Login onLogin={handleLogin} />;
    }

    // Render the appropriate page based on currentPage state
    const renderPage = () => {
        switch (currentPage) {
            case 'traceability':
                return <Traceability />;
            case 'suppliers':
                return <Suppliers onNavigate={handleNavigate} />;
            case 'supplier-request':
                return <SupplierRequest onNavigate={handleNavigate} />;
            case 'stock-transfer':
                return <StockTransfer />;
            case 'home':
            case 'users':
            case 'product-services':
            case 'facturation':
            case 'banks':
            case 'agenda':
            case 'tools':
            default:
                return <Traceability />;
        }
    };

    return (
        <Layout currentPage={currentPage} onNavigate={handleNavigate}>
            {renderPage()}
        </Layout>
    );
};

// Render the App
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
