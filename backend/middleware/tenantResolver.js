const Tenant = require('../models/Tenant');

/**
 * Resolves the active tenant from the request subdomain or custom header.
 * Example: acme.tenantos.app -> subdomain "acme"
 */
const tenantResolver = async (req, res, next) => {
  try {
    const host = req.headers.host || '';
    const customSubdomain = req.headers['x-tenant-subdomain'];

    let subdomain = customSubdomain ? customSubdomain.trim().toLowerCase() : null;

    if (!subdomain && host.includes('.')) {
      const hostWithoutPort = host.split(':')[0];
      const parts = hostWithoutPort.split('.');
      if (parts.length > 2) {
        subdomain = parts[0].toLowerCase();
      }
    }

    if (!subdomain || subdomain === 'www') {
      return res.status(400).json({ message: 'Valid tenant subdomain is required.' });
    }

    const tenant = await Tenant.findOne({ subdomain, isActive: true }).lean();
    if (!tenant) {
      return res.status(404).json({ message: `Tenant "${subdomain}" not found or inactive.` });
    }

    req.tenant = tenant;
    next();
  } catch (error) {
    console.error('Tenant resolution failed:', error);
    return res.status(500).json({ message: 'Failed to resolve tenant context.' });
  }
};

module.exports = tenantResolver;
