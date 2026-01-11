const express = require('express');
const router = express.Router();
const si = require('systeminformation');

router.get('/resources', async (req, res) => {
  try {
    const [cpu, mem, disk, network, currentLoad] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.fsSize(),
      si.networkStats(),
      si.currentLoad()
    ]);

    res.json({
      cpu: {
        manufacturer: cpu.manufacturer,
        brand: cpu.brand,
        cores: cpu.cores,
        physicalCores: cpu.physicalCores,
        speed: cpu.speed,
        currentLoad: currentLoad.currentLoad,
        avgLoad: currentLoad.avgLoad
      },
      memory: {
        total: mem.total,
        free: mem.free,
        used: mem.used,
        active: mem.active,
        available: mem.available,
        percentUsed: ((mem.used / mem.total) * 100).toFixed(2)
      },
      disk: disk.map(d => ({
        fs: d.fs,
        type: d.type,
        size: d.size,
        used: d.used,
        available: d.available,
        percentUsed: d.use,
        mount: d.mount
      })),
      network: network.map(n => ({
        iface: n.iface,
        rx_bytes: n.rx_bytes,
        tx_bytes: n.tx_bytes,
        rx_sec: n.rx_sec,
        tx_sec: n.tx_sec
      }))
    });
  } catch (error) {
    console.error('Error fetching system resources:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/uptime', async (req, res) => {
  try {
    const time = await si.time();
    res.json({
      uptime: time.uptime,
      timezone: time.timezone,
      timezoneName: time.timezoneName
    });
  } catch (error) {
    console.error('Error fetching uptime:', error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
