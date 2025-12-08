// Layout Component (wraps main content with sidebar and top nav)
const Layout = ({ children, currentPage, onNavigate }) => {
    return (
        <div className="app-container">
            <Sidebar currentPage={currentPage} onNavigate={onNavigate} />
            <TopNav currentPage={currentPage} onNavigate={onNavigate} />
            <main className="main-content">
                {children}
            </main>
        </div>
    );
};
