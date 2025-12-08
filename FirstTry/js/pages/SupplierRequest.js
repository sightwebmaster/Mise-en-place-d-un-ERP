// Supplier Request Form Page Component
const SupplierRequest = ({ onNavigate }) => {
    const [formData, setFormData] = React.useState({
        month: '',
        day: '',
        year: '',
        itemName: '',
        quantity: '',
        totalPrice: '',
        supplier: 'Alpha Foods Supply',
        email: 'contact@alphafoods.tn',
        paymentMethod: '',
        notes: ''
    });

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSaveDraft = () => {
        console.log('Saving as draft:', formData);
        alert('Draft saved successfully!');
    };

    const handleSubmit = () => {
        console.log('Submitting request:', formData);
        alert('Request submitted successfully!');
        onNavigate('suppliers');
    };

    const handleCancel = () => {
        onNavigate('suppliers');
    };

    const months = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const days = Array.from({ length: 31 }, (_, i) => i + 1);
    const years = Array.from({ length: 10 }, (_, i) => 2024 + i);

    return (
        <div className="supplier-request-page">
            <div className="form-container">
                {/* Form Header */}
                <div className="form-header">
                    <div className="supplier-icon">
                        <i className="fas fa-industry"></i>
                    </div>
                    <h2>Supplier Name</h2>
                </div>

                {/* Form Title Bar */}
                <div className="form-title-bar">
                    Purchase Order Request Form
                </div>

                {/* Form Body */}
                <div className="form-body">
                    {/* Date of Request */}
                    <div className="form-group">
                        <label>Date of Request</label>
                    </div>
                    <div className="form-row">
                        <div className="form-group">
                            <select 
                                value={formData.month}
                                onChange={(e) => handleChange('month', e.target.value)}
                            >
                                <option value="">Month</option>
                                {months.map((month, index) => (
                                    <option key={index} value={month}>{month}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <select 
                                value={formData.day}
                                onChange={(e) => handleChange('day', e.target.value)}
                            >
                                <option value="">Day</option>
                                {days.map(day => (
                                    <option key={day} value={day}>{day}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group with-icon">
                            <select 
                                value={formData.year}
                                onChange={(e) => handleChange('year', e.target.value)}
                            >
                                <option value="">Year</option>
                                {years.map(year => (
                                    <option key={year} value={year}>{year}</option>
                                ))}
                            </select>
                            <i className="fas fa-calendar-alt"></i>
                        </div>
                    </div>

                    {/* Item Details */}
                    <div className="form-row">
                        <div className="form-group">
                            <label>Item Name</label>
                            <input 
                                type="text" 
                                placeholder="Item"
                                value={formData.itemName}
                                onChange={(e) => handleChange('itemName', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Quantity</label>
                            <select 
                                value={formData.quantity}
                                onChange={(e) => handleChange('quantity', e.target.value)}
                            >
                                <option value="">number</option>
                                {Array.from({ length: 100 }, (_, i) => i + 1).map(num => (
                                    <option key={num} value={num}>{num}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Total Price</label>
                            <input 
                                type="text" 
                                placeholder="Price"
                                value={formData.totalPrice}
                                onChange={(e) => handleChange('totalPrice', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Supplier Info */}
                    <div className="form-row two-cols">
                        <div className="form-group">
                            <label>Supplier</label>
                            <input 
                                type="text" 
                                value={formData.supplier}
                                onChange={(e) => handleChange('supplier', e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input 
                                type="email" 
                                className="email-field"
                                value={formData.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="form-row full-width">
                        <div className="form-group">
                            <label>Payment Method</label>
                            <input 
                                type="text" 
                                className="payment-field"
                                placeholder="Credit Card/Debit Card/Invoice ...."
                                value={formData.paymentMethod}
                                onChange={(e) => handleChange('paymentMethod', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Notes */}
                    <div className="form-row full-width">
                        <div className="form-group">
                            <label>Notes</label>
                            <textarea 
                                placeholder="add notes"
                                value={formData.notes}
                                onChange={(e) => handleChange('notes', e.target.value)}
                            ></textarea>
                        </div>
                    </div>
                </div>

                {/* Form Actions */}
                <div className="form-actions">
                    <button className="btn btn-save-draft" onClick={handleSaveDraft}>
                        <i className="fas fa-save"></i> Save as Draft
                    </button>
                    <button className="btn btn-submit" onClick={handleSubmit}>
                        <i className="fas fa-check"></i> Submit Request
                    </button>
                    <button className="btn btn-cancel" onClick={handleCancel}>
                        <i className="fas fa-times"></i> Cancel
                    </button>
                </div>
            </div>
        </div>
    );
};
