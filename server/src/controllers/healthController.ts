import { Request, Response } from 'express';
import os from 'os';

export const getHealth = async (req: Request, res: Response) => {
  const estado = 'online';
  const memTotal = os.totalmem();
  const memFree = os.freemem();
  const memUsed = memTotal - memFree;
  const cpuUsage = os.loadavg()[0]; // carga promedio 1 minuto
  const cpuInfo = os.cpus();
  const osArch = os.arch();
  const osUser = os.userInfo().username;
  const platform = os.platform();
  const uptime = os.uptime();

  // Datos de disco (simulado, ya que en Node no es trivial, usamos el espacio del directorio actual)
  // Para simplificar, usamos el espacio del volumen donde está el proyecto con el módulo 'fs' y 'child_process'?
  // Podemos usar 'diskusage' pero mejor usar una aproximación con 'df' en Linux.
  // Para evitar dependencias extra, calculamos el espacio en disco del directorio actual usando 'child_process' (solo Linux/macOS)
  let diskInfo = { total: 'N/A', free: 'N/A', used: 'N/A' };
  try {
    const { execSync } = require('child_process');
    const stdout = execSync('df -k .').toString();
    const lines = stdout.trim().split('\n');
    const parts = lines[1].split(/\s+/);
    const totalKB = parseInt(parts[1]);
    const usedKB = parseInt(parts[2]);
    const freeKB = parseInt(parts[3]);
    diskInfo = {
      total: `${(totalKB / 1024 / 1024).toFixed(2)} GB`,
      free: `${(freeKB / 1024 / 1024).toFixed(2)} GB`,
      used: `${(usedKB / 1024 / 1024).toFixed(2)} GB`
    };
  } catch (err) {
    diskInfo = { total: 'No disponible', free: 'No disponible', used: 'No disponible' };
  }

  const healthData = {
    estado,
    memoria: {
      total: `${(memTotal / 1024 / 1024 / 1024).toFixed(2)} GB`,
      libre: `${(memFree / 1024 / 1024 / 1024).toFixed(2)} GB`,
      usado: `${(memUsed / 1024 / 1024 / 1024).toFixed(2)} GB`,
      porcentajeUso: `${((memUsed / memTotal) * 100).toFixed(2)}%`
    },
    cpu: {
      modelo: cpuInfo[0]?.model || 'Desconocido',
      nucleos: cpuInfo.length,
      cargaPromedio1min: cpuUsage.toFixed(2),
      cargaPorNucleo: cpuInfo.map((c, i) => `Núcleo ${i}: ${c.speed} MHz`)
    },
    sistemaOperativo: {
      arquitectura: osArch,
      plataforma: platform,
      usuario: osUser,
      hostname: os.hostname(),
      tiempoActividad: `${Math.floor(uptime / 3600)} horas ${Math.floor((uptime % 3600) / 60)} minutos`
    },
    disco: diskInfo
  };
  res.json(healthData);
};

export const getReport = async (req: Request, res: Response) => {
  const healthData = await new Promise((resolve) => {
    // Recolectar misma información que getHealth pero como texto
    const memTotal = os.totalmem();
    const memFree = os.freemem();
    const memUsed = memTotal - memFree;
    const cpuLoad = os.loadavg()[0];
    const cpus = os.cpus();
    const osArch = os.arch();
    const osUser = os.userInfo().username;
    const platform = os.platform();
    const uptime = os.uptime();

    let diskInfo = 'No disponible';
    try {
      const { execSync } = require('child_process');
      const stdout = execSync('df -k .').toString();
      const lines = stdout.trim().split('\n');
      const parts = lines[1].split(/\s+/);
      const totalKB = parseInt(parts[1]);
      const usedKB = parseInt(parts[2]);
      const freeKB = parseInt(parts[3]);
      diskInfo = `Total: ${(totalKB / 1024 / 1024).toFixed(2)} GB, Usado: ${(usedKB / 1024 / 1024).toFixed(2)} GB, Libre: ${(freeKB / 1024 / 1024).toFixed(2)} GB`;
    } catch (e) { /* ignorar */ }

    const reportText = `
=== REPORTE DE SALUD DEL SERVIDOR ===
Fecha: ${new Date().toISOString()}
Estado: online

--- MEMORIA RAM ---
Total: ${(memTotal / 1024 / 1024 / 1024).toFixed(2)} GB
Libre: ${(memFree / 1024 / 1024 / 1024).toFixed(2)} GB
Usada: ${(memUsed / 1024 / 1024 / 1024).toFixed(2)} GB
Uso: ${((memUsed / memTotal) * 100).toFixed(2)}%

--- CPU ---
Modelo: ${cpus[0]?.model || 'Desconocido'}
Núcleos: ${cpus.length}
Carga promedio (1 min): ${cpuLoad.toFixed(2)}
Detalle núcleos:
${cpus.map((c, i) => `  Núcleo ${i+1}: ${c.speed} MHz`).join('\n')}

--- SISTEMA OPERATIVO ---
Arquitectura: ${osArch}
Plataforma: ${platform}
Usuario: ${osUser}
Hostname: ${os.hostname()}
Tiempo activo: ${Math.floor(uptime / 3600)}h ${Math.floor((uptime % 3600) / 60)}m

--- DISCO (directorio actual) ---
${diskInfo}

--- RECURSOS DEL SISTEMA (adicional) ---
Memoria en uso por proceso: ${Math.round(process.memoryUsage().rss / 1024 / 1024)} MB
=====================================
    `;
    resolve(reportText);
  });
  res.setHeader('Content-Type', 'text/plain');
  res.setHeader('Content-Disposition', 'attachment; filename=report.txt');
  res.send(healthData);
};