$(document).ready(function() {
    // Mock data for demonstration
    let properties = [
        {
            id: 1,
            propertyTag: 'TAG001',
            itemNumber: 'ITEM001',
            quantity: 2,
            description: 'Office laptop for accounting department. High-performance laptops equipped with latest processors and sufficient RAM for accounting software and multitasking.',
            dateAcquired: '2024-01-15',
            category: 'Electronics',
            responsiblePerson: 'John Doe',
            office: 'Main Office',
            amount: 1500.00,
            poNumber: 'PO-2024-001',
            risNumber: 'RIS-001',
            status: 'APPROVED',
            createdAt: '2024-01-15T10:00:00Z',
            updatedAt: '2024-01-15T10:00:00Z',
            files: [
                { id: 1, filename: 'invoice.pdf', fileType: 'application/pdf', fileSize: 1024000 },
                { id: 2, filename: 'specifications.pdf', fileType: 'application/pdf', fileSize: 2048000 }
            ]
        },
        {
            id: 2,
            propertyTag: 'TAG002',
            itemNumber: 'ITEM002',
            quantity: 1,
            description: 'Office chair for conference room',
            dateAcquired: '2024-01-20',
            category: 'Furniture',
            responsiblePerson: 'Jane Smith',
            office: 'Conference Room',
            amount: 250.00,
            poNumber: 'PO-2024-002',
            risNumber: 'RIS-002',
            status: 'PENDING',
            createdAt: '2024-01-20T14:30:00Z',
            updatedAt: '2024-01-20T14:30:00Z'
        },
        {
            id: 3,
            propertyTag: 'TAG003',
            itemNumber: 'ITEM003',
            quantity: 5,
            description: 'Standing desks for development team. Ergonomic height-adjustable desks to promote better posture and productivity.',
            dateAcquired: '2024-02-01',
            category: 'Furniture',
            responsiblePerson: 'Mike Johnson',
            office: 'Development Office',
            amount: 2500.00,
            poNumber: 'PO-2024-003',
            risNumber: 'RIS-003',
            status: 'APPROVED',
            createdAt: '2024-02-01T09:15:00Z',
            updatedAt: '2024-02-01T09:15:00Z'
        },
        {
            id: 4,
            propertyTag: 'TAG004',
            itemNumber: 'ITEM004',
            quantity: 1,
            description: 'Company vehicle for sales team. Fuel-efficient sedan used for client visits and business travel.',
            dateAcquired: '2024-01-10',
            category: 'Vehicles',
            responsiblePerson: 'Sarah Wilson',
            office: 'Sales Department',
            amount: 25000.00,
            poNumber: 'PO-2024-005',
            risNumber: 'RIS-005',
            status: 'APPROVED',
            createdAt: '2024-01-10T08:30:00Z',
            updatedAt: '2024-01-10T08:30:00Z'
        },
        {
            id: 5,
            propertyTag: 'TAG005',
            itemNumber: 'ITEM005',
            quantity: 10,
            description: 'Office chairs for new workspace. Ergonomic chairs with lumbar support and adjustable features.',
            dateAcquired: '2024-02-15',
            category: 'Furniture',
            responsiblePerson: 'David Brown',
            office: 'New Wing',
            amount: 3000.00,
            poNumber: 'PO-2024-006',
            risNumber: 'RIS-006',
            status: 'APPROVED',
            createdAt: '2024-02-15T11:00:00Z',
            updatedAt: '2024-02-15T11:00:00Z'
        },
        {
            id: 6,
            propertyTag: 'TAG006',
            itemNumber: 'ITEM006',
            quantity: 2,
            description: 'Professional printers for marketing department. High-quality color printers for marketing materials.',
            dateAcquired: '2024-01-25',
            category: 'Office Equipment',
            responsiblePerson: 'Lisa Chen',
            office: 'Marketing Office',
            amount: 1200.00,
            poNumber: 'PO-2024-007',
            risNumber: 'RIS-007',
            status: 'APPROVED',
            createdAt: '2024-01-25T14:20:00Z',
            updatedAt: '2024-01-25T14:20:00Z'
        }
    ];

    let users = [
        {
            id: 1,
            email: 'admin@company.com',
            name: 'John Admin',
            role: 'ADMIN',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
        },
        {
            id: 2,
            email: 'admin2@company.com',
            name: 'Jane Admin',
            role: 'ADMIN',
            createdAt: '2024-01-05T00:00:00Z',
            updatedAt: '2024-01-05T00:00:00Z'
        },
        {
            id: 3,
            email: 'head@company.com',
            name: 'Mike Head',
            role: 'ADMIN_HEAD',
            createdAt: '2024-01-01T00:00:00Z',
            updatedAt: '2024-01-01T00:00:00Z'
        }
    ];

    let actionLogs = [
        {
            id: 1,
            actionType: 'CREATE',
            description: 'Created new property item TAG001',
            createdAt: '2024-01-15T10:00:00Z',
            user: {
                id: 1,
                name: 'John Admin',
                email: 'admin@company.com'
            },
            propertyItem: {
                id: 1,
                propertyTag: 'TAG001',
                itemNumber: 'ITEM001'
            }
        },
        {
            id: 2,
            actionType: 'UPDATE',
            description: 'Updated property item TAG002',
            createdAt: '2024-01-20T14:30:00Z',
            user: {
                id: 2,
                name: 'Jane Admin',
                email: 'admin2@company.com'
            },
            propertyItem: {
                id: 2,
                propertyTag: 'TAG002',
                itemNumber: 'ITEM002'
            }
        },
        {
            id: 3,
            actionType: 'APPROVE',
            description: 'Approved property item TAG001',
            createdAt: '2024-01-15T11:00:00Z',
            user: {
                id: 3,
                name: 'Mike Head',
                email: 'head@company.com'
            },
            propertyItem: {
                id: 1,
                propertyTag: 'TAG001',
                itemNumber: 'ITEM001'
            }
        }
    ];

    let pendingApprovals = [
        {
            id: 1,
            propertyTag: 'TAG007',
            itemNumber: 'ITEM007',
            description: 'New monitor for design team',
            category: 'Electronics',
            amount: 300.00,
            requestedBy: {
                name: 'John Admin',
                email: 'admin@company.com'
            },
            requestedAt: '2024-02-10T09:00:00Z',
            actionType: 'CREATE'
        },
        {
            id: 2,
            propertyTag: 'TAG002',
            itemNumber: 'ITEM002',
            description: 'Update office chair location',
            category: 'Furniture',
            amount: 250.00,
            requestedBy: {
                name: 'Jane Admin',
                email: 'admin2@company.com'
            },
            requestedAt: '2024-02-11T14:00:00Z',
            actionType: 'UPDATE'
        }
    ];

    let currentRole = null;
    let editingProperty = null;
    let selectedFiles = [];

    // Role selection
    $('.role-card').click(function() {
        currentRole = $(this).data('role');
        showDashboard(currentRole);
    });

    // Back to role selection
    $('#backBtn').click(function() {
        hideDashboard();
    });

    function showDashboard(role) {
        $('#roleSelection').addClass('hidden');
        $('#dashboardContainer').removeClass('hidden');
        $('#currentRoleBadge').text(role.replace('-', ' '));
        
        // Hide all dashboards
        $('.dashboard').addClass('hidden');
        
        // Show appropriate dashboard
        switch(role) {
            case 'admin':
                $('#adminDashboard').removeClass('hidden');
                loadAdminDashboard();
                break;
            case 'admin-head':
                $('#adminHeadDashboard').removeClass('hidden');
                loadAdminHeadDashboard();
                break;
            case 'public':
                $('#publicDashboard').removeClass('hidden');
                loadPublicDashboard();
                break;
        }
    }

    function hideDashboard() {
        $('#roleSelection').removeClass('hidden');
        $('#dashboardContainer').addClass('hidden');
        currentRole = null;
    }

    // Admin Dashboard Functions
    function loadAdminDashboard() {
        updateAdminStats();
        loadPropertiesTable();
        populateCategoryFilter();
    }

    function updateAdminStats() {
        const totalProperties = properties.length;
        const approvedProperties = properties.filter(p => p.status === 'APPROVED').length;
        const pendingProperties = properties.filter(p => p.status === 'PENDING').length;
        const rejectedProperties = properties.filter(p => p.status === 'REJECTED').length;

        $('#totalProperties').text(totalProperties);
        $('#approvedProperties').text(approvedProperties);
        $('#pendingProperties').text(pendingProperties);
        $('#rejectedProperties').text(rejectedProperties);
    }

    function loadPropertiesTable() {
        const tbody = $('#propertiesTableBody');
        tbody.empty();

        let filteredProperties = filterProperties();

        filteredProperties.forEach(property => {
            const row = `
                <tr>
                    <td>${property.propertyTag}</td>
                    <td>${property.itemNumber}</td>
                    <td>${property.description ? property.description.substring(0, 50) + '...' : ''}</td>
                    <td>${property.category}</td>
                    <td>${property.responsiblePerson}</td>
                    <td>${getStatusBadge(property.status)}</td>
                    <td>
                        <button class="btn btn-sm btn-primary view-property" data-id="${property.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn btn-sm btn-secondary edit-property" data-id="${property.id}">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger delete-property" data-id="${property.id}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </td>
                </tr>
            `;
            tbody.append(row);
        });

        // Add event listeners
        $('.view-property').click(function() {
            const propertyId = $(this).data('id');
            viewProperty(propertyId);
        });

        $('.edit-property').click(function() {
            const propertyId = $(this).data('id');
            editProperty(propertyId);
        });

        $('.delete-property').click(function() {
            const propertyId = $(this).data('id');
            deleteProperty(propertyId);
        });
    }

    function filterProperties() {
        let filtered = properties;
        
        const searchTerm = $('#searchInput').val().toLowerCase();
        const statusFilter = $('#statusFilter').val();
        const categoryFilter = $('#categoryFilter').val();

        if (searchTerm) {
            filtered = filtered.filter(property =>
                property.propertyTag.toLowerCase().includes(searchTerm) ||
                property.itemNumber.toLowerCase().includes(searchTerm) ||
                (property.description && property.description.toLowerCase().includes(searchTerm)) ||
                (property.responsiblePerson && property.responsiblePerson.toLowerCase().includes(searchTerm))
            );
        }

        if (statusFilter !== 'all') {
            filtered = filtered.filter(property => property.status === statusFilter);
        }

        if (categoryFilter !== 'all') {
            filtered = filtered.filter(property => property.category === categoryFilter);
        }

        return filtered;
    }

    function populateCategoryFilter() {
        const categories = [...new Set(properties.map(p => p.category).filter(Boolean))];
        const select = $('#categoryFilter');
        select.empty();
        select.append('<option value="all">All Categories</option>');
        
        categories.forEach(category => {
            select.append(`<option value="${category}">${category}</option>`);
        });
    }

    function getStatusBadge(status) {
        const badges = {
            'APPROVED': '<span class="status-badge approved">Approved</span>',
            'PENDING': '<span class="status-badge pending">Pending</span>',
            'REJECTED': '<span class="status-badge rejected">Rejected</span>'
        };
        return badges[status] || status;
    }

    // Admin Head Dashboard Functions
    function loadAdminHeadDashboard() {
        updateAdminHeadStats();
        loadPendingApprovals();
        loadAdminsTable();
        loadActionLogs();
    }

    function updateAdminHeadStats() {
        const adminCount = users.filter(u => u.role === 'ADMIN').length;
        const totalActions = actionLogs.length;
        const approvedCount = actionLogs.filter(log => log.actionType === 'APPROVE').length;
        const pendingApprovalsCount = pendingApprovals.length;

        $('#adminCount').text(adminCount);
        $('#totalActions').text(totalActions);
        $('#approvedCount').text(approvedCount);
        $('#pendingApprovals').text(pendingApprovalsCount);
    }

    function loadPendingApprovals() {
        const container = $('#approvalsList');
        container.empty();

        if (pendingApprovals.length === 0) {
            container.append('<p class="text-center">No pending approvals at this time.</p>');
            return;
        }

        pendingApprovals.forEach(approval => {
            const approvalCard = `
                <div class="approval-card">
                    <div class="approval-header">
                        <div class="approval-info">
                            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                                ${getStatusBadge(approval.actionType === 'CREATE' ? 'PENDING' : 'PENDING')}
                                <span style="font-size: 0.9rem; color: #666;">
                                    ${new Date(approval.requestedAt).toLocaleDateString()}
                                </span>
                            </div>
                            <div class="approval-grid">
                                <div class="approval-detail">
                                    <strong>Property Tag:</strong>
                                    <span>${approval.propertyTag}</span>
                                </div>
                                <div class="approval-detail">
                                    <strong>Item Number:</strong>
                                    <span>${approval.itemNumber}</span>
                                </div>
                                <div class="approval-detail">
                                    <strong>Category:</strong>
                                    <span>${approval.category}</span>
                                </div>
                                <div class="approval-detail">
                                    <strong>Amount:</strong>
                                    <span>₱${approval.amount?.toFixed(2)}</span>
                                </div>
                            </div>
                            ${approval.description ? `
                                <div style="margin-bottom: 1rem;">
                                    <strong>Description:</strong>
                                    <p style="margin-top: 0.5rem; color: #666;">${approval.description}</p>
                                </div>
                            ` : ''}
                            <div style="font-size: 0.9rem; color: #666;">
                                Requested by: ${approval.requestedBy.name} (${approval.requestedBy.email})
                            </div>
                        </div>
                        <div class="approval-actions">
                            <textarea class="approval-comments" placeholder="Add comments (optional)" rows="3" style="width: 100%; margin-bottom: 0.5rem; padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px;"></textarea>
                            <div style="display: flex; gap: 0.5rem;">
                                <button class="btn btn-sm btn-success approve-btn" data-id="${approval.id}">
                                    <i class="fas fa-check"></i> Approve
                                </button>
                                <button class="btn btn-sm btn-danger reject-btn" data-id="${approval.id}">
                                    <i class="fas fa-times"></i> Reject
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            container.append(approvalCard);
        });

        // Add event listeners
        $('.approve-btn').click(function() {
            const approvalId = $(this).data('id');
            const comments = $(this).closest('.approval-actions').find('.approval-comments').val();
            approveApproval(approvalId, comments);
        });

        $('.reject-btn').click(function() {
            const approvalId = $(this).data('id');
            const comments = $(this).closest('.approval-actions').find('.approval-comments').val();
            rejectApproval(approvalId, comments);
        });
    }

    function loadAdminsTable() {
        const tbody = $('#adminsTableBody');
        tbody.empty();

        const admins = users.filter(u => u.role === 'ADMIN');

        admins.forEach(admin => {
            const row = `
                <tr>
                    <td>${admin.name}</td>
                    <td>${admin.email}</td>
                    <td>${getRoleBadge(admin.role)}</td>
                    <td>${new Date(admin.createdAt).toLocaleDateString()}</td>
                    <td>
                        <button class="btn btn-sm btn-danger delete-admin" data-id="${admin.id}">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </td>
                </tr>
            `;
            tbody.append(row);
        });

        // Add event listeners
        $('.delete-admin').click(function() {
            const adminId = $(this).data('id');
            deleteAdmin(adminId);
        });
    }

    function loadActionLogs() {
        const tbody = $('#logsTableBody');
        tbody.empty();

        let filteredLogs = filterActionLogs();

        filteredLogs.forEach(log => {
            const row = `
                <tr>
                    <td>${getActionBadge(log.actionType)}</td>
                    <td>${log.description}</td>
                    <td>
                        <div>
                            <div style="font-weight: 500;">${log.user.name}</div>
                            <div style="font-size: 0.8rem; color: #666;">${log.user.email}</div>
                        </div>
                    </td>
                    <td>
                        ${log.propertyItem ? `
                            <div>
                                <div style="font-weight: 500;">${log.propertyItem.propertyTag}</div>
                                <div style="font-size: 0.8rem; color: #666;">${log.propertyItem.itemNumber}</div>
                            </div>
                        ` : 'N/A'}
                    </td>
                    <td>${new Date(log.createdAt).toLocaleString()}</td>
                </tr>
            `;
            tbody.append(row);
        });
    }

    function filterActionLogs() {
        let filtered = actionLogs;
        
        const searchTerm = $('#logSearch').val().toLowerCase();
        const logFilter = $('#logFilter').val();

        if (searchTerm) {
            filtered = filtered.filter(log =>
                log.description.toLowerCase().includes(searchTerm) ||
                log.user.name.toLowerCase().includes(searchTerm) ||
                log.user.email.toLowerCase().includes(searchTerm) ||
                (log.propertyItem && log.propertyItem.propertyTag.toLowerCase().includes(searchTerm))
            );
        }

        if (logFilter !== 'all') {
            filtered = filtered.filter(log => log.actionType === logFilter);
        }

        return filtered;
    }

    function getActionBadge(actionType) {
        const badges = {
            'CREATE': '<span class="status-badge" style="background: #e3f2fd; color: #1976d2;">Create</span>',
            'UPDATE': '<span class="status-badge" style="background: #fff3cd; color: #856404;">Update</span>',
            'DELETE': '<span class="status-badge" style="background: #f8d7da; color: #721c24;">Delete</span>',
            'APPROVE': '<span class="status-badge approved">Approve</span>',
            'REJECT': '<span class="status-badge rejected">Reject</span>'
        };
        return badges[actionType] || actionType;
    }

    function getRoleBadge(role) {
        const badges = {
            'ADMIN': '<span class="status-badge" style="background: #e3f2fd; color: #1976d2;">Admin</span>',
            'ADMIN_HEAD': '<span class="status-badge" style="background: #f3e5f5; color: #7b1fa2;">Admin Head</span>',
            'PUBLIC': '<span class="status-badge" style="background: #f5f5f5; color: #616161;">Public</span>'
        };
        return badges[role] || role;
    }

    // Public Dashboard Functions
    function loadPublicDashboard() {
        updatePublicStats();
        loadPublicProperties();
        populatePublicFilters();
    }

    function updatePublicStats() {
        const approvedProperties = properties.filter(p => p.status === 'APPROVED');
        const totalProperties = approvedProperties.length;
        const categories = [...new Set(approvedProperties.map(p => p.category).filter(Boolean))];
        const totalItems = approvedProperties.reduce((sum, p) => sum + (p.quantity || 0), 0);
        const totalValue = approvedProperties.reduce((sum, p) => sum + (p.amount || 0), 0);

        $('#publicTotalProperties').text(totalProperties);
        $('#categoryCount').text(categories.length);
        $('#totalItems').text(totalItems);
        $('#totalValue').text('₱' + totalValue.toFixed(2));
    }

    function loadPublicProperties() {
        const approvedProperties = properties.filter(p => p.status === 'APPROVED');
        let filteredProperties = filterPublicProperties(approvedProperties);
        
        if ($('#gridViewBtn').hasClass('active')) {
            loadPropertiesGrid(filteredProperties);
        } else {
            loadPropertiesList(filteredProperties);
        }
    }

    function filterPublicProperties(propertyList) {
        let filtered = propertyList;
        
        const searchTerm = $('#publicSearch').val().toLowerCase();
        const categoryFilter = $('#publicCategoryFilter').val();
        const officeFilter = $('#publicOfficeFilter').val();
        const sortBy = $('#sortBy').val();

        if (searchTerm) {
            filtered = filtered.filter(property =>
                property.propertyTag.toLowerCase().includes(searchTerm) ||
                property.itemNumber.toLowerCase().includes(searchTerm) ||
                (property.description && property.description.toLowerCase().includes(searchTerm)) ||
                (property.responsiblePerson && property.responsiblePerson.toLowerCase().includes(searchTerm)) ||
                (property.office && property.office.toLowerCase().includes(searchTerm))
            );
        }

        if (categoryFilter !== 'all') {
            filtered = filtered.filter(property => property.category === categoryFilter);
        }

        if (officeFilter !== 'all') {
            filtered = filtered.filter(property => property.office === officeFilter);
        }

        // Sort properties
        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'newest':
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                case 'oldest':
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                case 'amount-high':
                    return (b.amount || 0) - (a.amount || 0);
                case 'amount-low':
                    return (a.amount || 0) - (b.amount || 0);
                case 'name-asc':
                    return a.propertyTag.localeCompare(b.propertyTag);
                case 'name-desc':
                    return b.propertyTag.localeCompare(a.propertyTag);
                default:
                    return 0;
            }
        });

        return filtered;
    }

    function loadPropertiesGrid(propertyList) {
        const container = $('#propertiesGrid');
        container.empty();

        propertyList.forEach(property => {
            const card = `
                <div class="property-card">
                    <div class="property-header">
                        <div class="property-title">
                            <h4>${property.propertyTag}</h4>
                            <p>${property.itemNumber}</p>
                        </div>
                        ${getStatusBadge(property.status)}
                    </div>
                    ${property.description ? `
                        <div class="property-description">
                            ${property.description.length > 100 ? property.description.substring(0, 100) + '...' : property.description}
                        </div>
                    ` : ''}
                    <div class="property-grid">
                        <div class="property-detail">
                            <strong>Category:</strong>
                            <span>${property.category}</span>
                        </div>
                        <div class="property-detail">
                            <strong>Quantity:</strong>
                            <span>${property.quantity}</span>
                        </div>
                        <div class="property-detail">
                            <strong>Office:</strong>
                            <span>${property.office}</span>
                        </div>
                        <div class="property-detail">
                            <strong>Amount:</strong>
                            <span>₱${property.amount?.toFixed(2)}</span>
                        </div>
                    </div>
                    ${property.responsiblePerson ? `
                        <div class="property-detail">
                            <strong>Responsible:</strong>
                            <span>${property.responsiblePerson}</span>
                        </div>
                    ` : ''}
                    <button class="btn btn-primary view-property-details" data-id="${property.id}">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                </div>
            `;
            container.append(card);
        });

        // Add event listeners
        $('.view-property-details').click(function() {
            const propertyId = $(this).data('id');
            showPropertyDetails(propertyId);
        });
    }

    function loadPropertiesList(propertyList) {
        const container = $('#propertiesList');
        container.empty();

        propertyList.forEach(property => {
            const item = `
                <div class="property-list-item">
                    <div class="property-list-content">
                        <div class="property-list-info">
                            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 0.5rem;">
                                <h4 style="margin: 0; color: #2c3e50;">${property.propertyTag}</h4>
                                <span style="color: #666;">${property.itemNumber}</span>
                                ${getStatusBadge(property.status)}
                            </div>
                            ${property.description ? `
                                <p style="color: #666; margin-bottom: 1rem;">
                                    ${property.description.length > 150 ? property.description.substring(0, 150) + '...' : property.description}
                                </p>
                            ` : ''}
                            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem;">
                                <div>
                                    <strong>Category:</strong>
                                    <span style="margin-left: 0.5rem; color: #666;">${property.category}</span>
                                </div>
                                <div>
                                    <strong>Quantity:</strong>
                                    <span style="margin-left: 0.5rem; color: #666;">${property.quantity}</span>
                                </div>
                                <div>
                                    <strong>Office:</strong>
                                    <span style="margin-left: 0.5rem; color: #666;">${property.office}</span>
                                </div>
                                <div>
                                    <strong>Amount:</strong>
                                    <span style="margin-left: 0.5rem; color: #666;">₱${property.amount?.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                        <div class="property-list-actions">
                            <button class="btn btn-primary view-property-details" data-id="${property.id}">
                                <i class="fas fa-eye"></i> View
                            </button>
                        </div>
                    </div>
                </div>
            `;
            container.append(item);
        });

        // Add event listeners
        $('.view-property-details').click(function() {
            const propertyId = $(this).data('id');
            showPropertyDetails(propertyId);
        });
    }

    function populatePublicFilters() {
        const approvedProperties = properties.filter(p => p.status === 'APPROVED');
        const categories = [...new Set(approvedProperties.map(p => p.category).filter(Boolean))];
        const offices = [...new Set(approvedProperties.map(p => p.office).filter(Boolean))];

        // Populate category filter
        const categorySelect = $('#publicCategoryFilter');
        categorySelect.empty();
        categorySelect.append('<option value="all">All Categories</option>');
        categories.forEach(category => {
            categorySelect.append(`<option value="${category}">${category}</option>`);
        });

        // Populate office filter
        const officeSelect = $('#publicOfficeFilter');
        officeSelect.empty();
        officeSelect.append('<option value="all">All Offices</option>');
        offices.forEach(office => {
            officeSelect.append(`<option value="${office}">${office}</option>`);
        });
    }

    // Modal Functions
    function openModal(title = 'Add New Property Item') {
        $('#modalTitle').text(title);
        $('#propertyModal').addClass('show');
        $('body').css('overflow', 'hidden');
    }

    function closeModal() {
        $('#propertyModal').removeClass('show');
        $('body').css('overflow', 'auto');
        resetPropertyForm();
    }

    function openAdminModal() {
        $('#adminModal').addClass('show');
        $('body').css('overflow', 'hidden');
    }

    function closeAdminModal() {
        $('#adminModal').removeClass('show');
        $('body').css('overflow', 'auto');
        resetAdminForm();
    }

    function showPropertyDetails(propertyId) {
        const property = properties.find(p => p.id === propertyId);
        if (!property) return;

        const details = `
            <div class="property-details-grid">
                <div class="property-detail-group">
                    <label>Property Tag</label>
                    <p>${property.propertyTag}</p>
                </div>
                <div class="property-detail-group">
                    <label>Item Number</label>
                    <p>${property.itemNumber}</p>
                </div>
                <div class="property-detail-group">
                    <label>Category</label>
                    <p>${property.category}</p>
                </div>
                <div class="property-detail-group">
                    <label>Quantity</label>
                    <p>${property.quantity}</p>
                </div>
                <div class="property-detail-group">
                    <label>Office</label>
                    <p>${property.office}</p>
                </div>
                <div class="property-detail-group">
                    <label>Amount</label>
                    <p>₱${property.amount?.toFixed(2)}</p>
                </div>
                <div class="property-detail-group">
                    <label>Responsible Person</label>
                    <p>${property.responsiblePerson}</p>
                </div>
                <div class="property-detail-group">
                    <label>Date Acquired</label>
                    <p>${property.dateAcquired ? new Date(property.dateAcquired).toLocaleDateString() : 'N/A'}</p>
                </div>
            </div>
            ${property.description ? `
                <div class="property-detail-group">
                    <label>Description</label>
                    <p>${property.description}</p>
                </div>
            ` : ''}
            ${property.poNumber ? `
                <div class="property-detail-group">
                    <label>P.O. Number</label>
                    <p>${property.poNumber}</p>
                </div>
            ` : ''}
            ${property.risNumber ? `
                <div class="property-detail-group">
                    <label>RIS Number</label>
                    <p>${property.risNumber}</p>
                </div>
            ` : ''}
            ${property.files && property.files.length > 0 ? `
                <div class="property-detail-group">
                    <label>Attached Files</label>
                    <div style="margin-top: 0.5rem;">
                        ${property.files.map(file => `
                            <div style="padding: 0.5rem; background: #f8f9fa; border-radius: 4px; margin-bottom: 0.5rem;">
                                <i class="fas fa-file"></i> ${file.filename}
                            </div>
                        `).join('')}
                    </div>
                </div>
            ` : ''}
        `;

        $('#propertyDetailsContent').html(details);
        $('#propertyDetailsModal').addClass('show');
        $('body').css('overflow', 'hidden');
    }

    function closePropertyDetailsModal() {
        $('#propertyDetailsModal').removeClass('show');
        $('body').css('overflow', 'auto');
    }

    // Form Functions
    function resetPropertyForm() {
        $('#propertyForm')[0].reset();
        selectedFiles = [];
        $('#fileList').empty();
        editingProperty = null;
    }

    function resetAdminForm() {
        $('#adminForm')[0].reset();
    }

    // Property Management Functions
    function viewProperty(propertyId) {
        showPropertyDetails(propertyId);
    }

    function editProperty(propertyId) {
        const property = properties.find(p => p.id === propertyId);
        if (!property) return;

        editingProperty = property;
        
        // Populate form
        $('#propertyTag').val(property.propertyTag).prop('disabled', true);
        $('#itemNumber').val(property.itemNumber).prop('disabled', true);
        $('#quantity').val(property.quantity || 1);
        $('#description').val(property.description || '');
        $('#dateAcquired').val(property.dateAcquired || '');
        $('#category').val(property.category || '');
        $('#responsiblePerson').val(property.responsiblePerson || '');
        $('#office').val(property.office || '');
        $('#amount').val(property.amount || '');
        $('#poNumber').val(property.poNumber || '');
        $('#risNumber').val(property.risNumber || '');

        openModal('Edit Property Item');
    }

    function deleteProperty(propertyId) {
        if (confirm('Are you sure you want to delete this property item?')) {
            properties = properties.filter(p => p.id !== propertyId);
            loadAdminDashboard();
            
            // Show success message
            showNotification('Property deleted successfully', 'success');
        }
    }

    // Admin Management Functions
    function deleteAdmin(adminId) {
        if (confirm('Are you sure you want to delete this admin account?')) {
            users = users.filter(u => u.id !== adminId);
            loadAdminHeadDashboard();
            
            // Show success message
            showNotification('Admin account deleted successfully', 'success');
        }
    }

    function approveApproval(approvalId, comments) {
        pendingApprovals = pendingApprovals.filter(a => a.id !== approvalId);
        loadAdminHeadDashboard();
        
        // Show success message
        showNotification('Approval approved successfully', 'success');
    }

    function rejectApproval(approvalId, comments) {
        pendingApprovals = pendingApprovals.filter(a => a.id !== approvalId);
        loadAdminHeadDashboard();
        
        // Show success message
        showNotification('Approval rejected successfully', 'success');
    }

    // Event Listeners
    $('#addPropertyBtn').click(function() {
        editingProperty = null;
        $('#propertyTag').prop('disabled', false);
        $('#itemNumber').prop('disabled', false);
        openModal();
    });

    $('#addAdminBtn, #addAdminBtn2').click(function() {
        openAdminModal();
    });

    // Property form submission
    $('#propertyForm').submit(function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const propertyData = {
            propertyTag: formData.get('propertyTag'),
            itemNumber: formData.get('itemNumber'),
            quantity: parseInt(formData.get('quantity')) || 1,
            description: formData.get('description'),
            dateAcquired: formData.get('dateAcquired'),
            category: formData.get('category'),
            responsiblePerson: formData.get('responsiblePerson'),
            office: formData.get('office'),
            amount: parseFloat(formData.get('amount')) || 0,
            poNumber: formData.get('poNumber'),
            risNumber: formData.get('risNumber'),
            status: 'PENDING',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        if (editingProperty) {
            // Update existing property
            const index = properties.findIndex(p => p.id === editingProperty.id);
            if (index !== -1) {
                properties[index] = { ...properties[index], ...propertyData };
                showNotification('Property updated successfully', 'success');
            }
        } else {
            // Add new property
            const newProperty = {
                id: Date.now(),
                ...propertyData
            };
            properties.push(newProperty);
            showNotification('Property added successfully', 'success');
        }

        closeModal();
        loadAdminDashboard();
    });

    // Admin form submission
    $('#adminForm').submit(function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const adminData = {
            id: Date.now(),
            email: formData.get('adminEmail'),
            name: formData.get('adminName'),
            role: 'ADMIN',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        users.push(adminData);
        closeAdminModal();
        loadAdminHeadDashboard();
        
        showNotification('Admin account created successfully', 'success');
    });

    // File upload handling
    $('#fileInput').change(function(e) {
        const files = Array.from(e.target.files);
        files.forEach(file => {
            selectedFiles.push(file);
            addFileToList(file);
        });
    });

    function addFileToList(file) {
        const fileItem = `
            <div class="file-item">
                <div class="file-info">
                    <i class="fas fa-file"></i>
                    <span class="file-name">${file.name}</span>
                    <span class="file-size">(${(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                </div>
                <button type="button" class="remove-file" onclick="removeFile(${selectedFiles.length - 1})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        $('#fileList').append(fileItem);
    }

    // Make removeFile globally accessible
    window.removeFile = function(index) {
        selectedFiles.splice(index, 1);
        $('#fileList').empty();
        selectedFiles.forEach(file => addFileToList(file));
    };

    // Filter event listeners
    $('#searchInput, #statusFilter, #categoryFilter').on('input change', function() {
        loadPropertiesTable();
    });

    $('#logSearch, #logFilter').on('input change', function() {
        loadActionLogs();
    });

    $('#publicSearch, #publicCategoryFilter, #publicOfficeFilter, #sortBy').on('input change', function() {
        loadPublicProperties();
    });

    // Tab switching
    $('.tab-btn').click(function() {
        const tabId = $(this).data('tab');
        
        // Update tab buttons
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        
        // Update tab content
        $('.tab-content').removeClass('active');
        $(`#${tabId}`).addClass('active');
    });

    // View toggle
    $('#gridViewBtn').click(function() {
        $('#gridViewBtn').addClass('active');
        $('#listViewBtn').removeClass('active');
        $('#propertiesGrid').removeClass('hidden');
        $('#propertiesList').addClass('hidden');
        loadPublicProperties();
    });

    $('#listViewBtn').click(function() {
        $('#listViewBtn').addClass('active');
        $('#gridViewBtn').removeClass('active');
        $('#propertiesList').removeClass('hidden');
        $('#propertiesGrid').addClass('hidden');
        loadPublicProperties();
    });

    // Close modals when clicking outside
    $(window).click(function(e) {
        if ($(e.target).hasClass('modal')) {
            if ($(e.target).attr('id') === 'propertyModal') {
                closeModal();
            } else if ($(e.target).attr('id') === 'adminModal') {
                closeAdminModal();
            } else if ($(e.target).attr('id') === 'propertyDetailsModal') {
                closePropertyDetailsModal();
            }
        }
    });

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = $(`
            <div class="notification notification-${type}" style="
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 6px;
                color: white;
                font-weight: 500;
                z-index: 9999;
                animation: slideInRight 0.3s ease;
                max-width: 300px;
            ">
                ${message}
            </div>
        `);

        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        notification.css('background-color', colors[type] || colors.info);

        $('body').append(notification);

        // Remove notification after 3 seconds
        setTimeout(function() {
            notification.fadeOut(function() {
                $(this).remove();
            });
        }, 3000);
    }

    // Add CSS for notification animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);

    // Initialize tooltips and other interactive elements
    $('[data-toggle="tooltip"]').tooltip();
});