const express = require('express');
const router = express.Router();
const Docker = require('dockerode');

const docker = new Docker({ socketPath: '/var/run/docker.sock' });

router.get('/containers', async (req, res) => {
  try {
    const containers = await docker.listContainers({ all: true });

    const detailedContainers = await Promise.all(
      containers.map(async (containerInfo) => {
        const container = docker.getContainer(containerInfo.Id);
        const stats = await container.stats({ stream: false });
        const inspect = await container.inspect();

        return {
          id: containerInfo.Id,
          name: containerInfo.Names[0].replace('/', ''),
          image: containerInfo.Image,
          state: containerInfo.State,
          status: containerInfo.Status,
          created: containerInfo.Created,
          ports: containerInfo.Ports,
          cpu: calculateCPUPercent(stats),
          memory: {
            usage: stats.memory_stats.usage,
            limit: stats.memory_stats.limit,
            percent: (stats.memory_stats.usage / stats.memory_stats.limit) * 100
          },
          network: inspect.NetworkSettings.Networks
        };
      })
    );

    res.json(detailedContainers);
  } catch (error) {
    console.error('Error fetching containers:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/containers/:id', async (req, res) => {
  try {
    const container = docker.getContainer(req.params.id);
    const inspect = await container.inspect();
    res.json(inspect);
  } catch (error) {
    console.error('Error fetching container details:', error);
    res.status(500).json({ error: error.message });
  }
});

router.post('/containers/:id/:action', async (req, res) => {
  try {
    const container = docker.getContainer(req.params.id);
    const action = req.params.action;

    switch (action) {
      case 'start':
        await container.start();
        break;
      case 'stop':
        await container.stop();
        break;
      case 'restart':
        await container.restart();
        break;
      default:
        return res.status(400).json({ error: 'Invalid action' });
    }

    res.json({ success: true, action });
  } catch (error) {
    console.error('Error performing container action:', error);
    res.status(500).json({ error: error.message });
  }
});

function calculateCPUPercent(stats) {
  const cpuDelta = stats.cpu_stats.cpu_usage.total_usage - stats.precpu_stats.cpu_usage.total_usage;
  const systemDelta = stats.cpu_stats.system_cpu_usage - stats.precpu_stats.system_cpu_usage;
  const cpuCount = stats.cpu_stats.online_cpus || 1;

  if (systemDelta > 0 && cpuDelta > 0) {
    return (cpuDelta / systemDelta) * cpuCount * 100;
  }
  return 0;
}

module.exports = router;
