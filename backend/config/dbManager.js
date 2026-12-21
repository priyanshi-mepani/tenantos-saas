const mongoose = require('mongoose');

// Cache active tenant database connections to avoid reconnecting on every request
const connectionCache = new Map();

/**
 * Returns a Mongoose connection isolated to the specified tenant database.
 */
const getTenantConnection = async (dbName) => {
  if (!dbName) {
    throw new Error('Tenant database name is required.');
  }

  if (connectionCache.has(dbName)) {
    return connectionCache.get(dbName);
  }

  const baseUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
  const tenantConnection = mongoose.createConnection(`${baseUri}/${dbName}`, {
    autoIndex: true,
    maxPoolSize: 10,
  });

  tenantConnection.on('connected', () => {
    console.log(`Connected to tenant DB: ${dbName}`);
  });

  tenantConnection.on('error', (err) => {
    console.error(`Connection error on tenant DB (${dbName}):`, err);
    connectionCache.delete(dbName);
  });

  connectionCache.set(dbName, tenantConnection);
  return tenantConnection;
};

/**
 * Closes all cached tenant connections during graceful shutdown.
 */
const closeAllConnections = async () => {
  for (const [dbName, conn] of connectionCache.entries()) {
    await conn.close();
    connectionCache.delete(dbName);
  }
};

module.exports = { getTenantConnection, closeAllConnections };
