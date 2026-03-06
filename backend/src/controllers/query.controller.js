const { prisma } = require('../server');

const createQuery = async (req, res) => {
    const { patientName, departmentId, description } = req.body;
    try {
        const query = await prisma.query.create({
            data: { patientName, departmentId: parseInt(departmentId), description }
        });
        res.status(201).json(query);
    } catch (error) {
        res.status(400).json({ error: 'Failed to create query' });
    }
};

const getQueries = async (req, res) => {
    const { departmentId, status } = req.query;
    try {
        const filters = {};
        if (departmentId) filters.departmentId = parseInt(departmentId);
        if (status) filters.status = status;

        const queries = await prisma.query.findMany({
            where: filters,
            include: { department: true, staff: { select: { name: true } } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(queries);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch queries' });
    }
};

const updateQueryStatus = async (req, res) => {
    const { id } = req.params;
    const { status, staffId } = req.body;
    try {
        const updateData = { status };
        if (status === 'RESOLVED') updateData.resolvedAt = new Date().toISOString();
        if (staffId) updateData.staffId = parseInt(staffId);

        const query = await prisma.query.update({
            where: { id: parseInt(id) },
            data: updateData
        });
        res.json(query);
    } catch (error) {
        res.status(400).json({ error: 'Update failed' });
    }
};

const getAnalytics = async (req, res) => {
    try {
        const total = await prisma.query.count();
        const resolved = await prisma.query.count({ where: { status: 'RESOLVED' } });
        const pending = await prisma.query.count({ where: { status: 'PENDING' } });

        const workload = await prisma.department.findMany({
            include: { _count: { select: { queries: true } } }
        });

        const trends = await prisma.query.groupBy({
            by: ['createdAt'],
            where: { status: 'RESOLVED' },
            _count: { id: true },
        });

        res.json({
            metrics: { total, resolved, pending, avgResponseTime: '2.5h' },
            workload: workload.map(d => ({ name: d.name, count: d._count.queries })),
            trends: trends.map(t => ({ date: t.createdAt.toISOString().split('T')[0], count: t._count.id }))
        });
    } catch (error) {
        res.status(500).json({ error: 'Analytics failed' });
    }
};

module.exports = { createQuery, getQueries, updateQueryStatus, getAnalytics };
