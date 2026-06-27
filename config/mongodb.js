export const mongoUri = process.env.MONGODB_URI || 'YOUR_MONGODB_ATLAS_URI';

export const isMongoConfigured = () =>
  mongoUri && !mongoUri.includes('YOUR_MONGODB');
