const express = require('express');
const Tenant = require('../models/Tenant');
const tenantResolver = require('../middleware/tenantResolver');

const router = express.Router();

// Create a new tenant workspace
router.post('/register', async (req, res) => {
  try {
    const { name, subdomain, primaryColor, logoUrl } = req.body;

    if (!name || !subdomain) {
      return res.status(400).json({ message: 'Name and subdomain are required.' });
    }

    const normalizedSubdomain = subdomain.trim().toLowerCase();
    const existing = await Tenant.findOne({ subdomain: normalizedSubdomain });
    if (existing) {
      return res.status(409).json({ message: 'Subdomain is already taken.' });
    }

    const tenant = await Tenant.create({
      name: name.trim(),
      subdomain: normalizedSubdomain,
      dbName: `tenantos_${normalizedSubdomain.replace(/[^a-z0-9_]/g, '_')}`,
      branding: {
        companyName: name.trim(),
        primaryColor: primaryColor || '#2563eb',
        logoUrl: logoUrl || '',
      },
    });

    return res.status(201).json({ message: 'Tenant registered successfully.', tenant });
  } catch (error) {
    console.error('Tenant registration error:', error);
    return res.status(500).json({ message: 'Failed to register tenant.' });
  }
});

// Get the currently resolved tenant's branding/config
router.get('/me', tenantResolver, (req, res) => {
  return res.json({ tenant: req.tenant });
});

module.exports = router;
