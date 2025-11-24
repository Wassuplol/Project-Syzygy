// Simple healthcheck for Docker
// Returns exit code 0 if healthy, 1 if unhealthy

try {
  // Add any specific health checks here
  // For now, just check that the process is running
  console.log('Health check passed');
  process.exit(0);
} catch (error) {
  console.error('Health check failed:', error.message);
  process.exit(1);
}