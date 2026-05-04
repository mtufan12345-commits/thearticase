module.exports = {
  apps: [{
    name: 'thearticase',
    script: 'node_modules/.bin/next',
    args: 'start -p 3004',
    cwd: '/root/thearticase',
    env: {
      NODE_ENV: 'production',
    },
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '512M',
  }],
}
