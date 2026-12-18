// API locale, en mémoire : mêmes routes que l'API de formation.
// Les données reviennent à leur état initial à chaque redémarrage.
import { createServer } from 'node:http';

const PORT = 3001;
const BASE = '/api/v1';

const brands = [
  { id: 1, name: 'Scheiner' },
  { id: 2, name: 'Legrand' },
  { id: 3, name: 'Autel' },
  { id: 4, name: 'Ingeteam' },
];

let stations = [
  { id: 1, name: 'Rivoli', location: '12 rue de Rivoli, 75004 Paris', collector: 'VoltNet', power: 22, createdAt: '2021-03-15', brandID: 1 },
  { id: 2, name: 'Part-Dieu', location: '5 place Charles Béraudier, 69003 Lyon', collector: 'ChargePlus', power: 50, createdAt: '2018-05-12', brandID: 2 },
  { id: 3, name: 'Vieux-Port', location: '2 quai du Port, 13002 Marseille', collector: 'VoltNet', power: 150, createdAt: '2019-11-04', brandID: 3 },
  { id: 4, name: 'Capitole', location: '1 place du Capitole, 31000 Toulouse', collector: 'Énergie Ville', power: 7, createdAt: '2020-07-21', brandID: 4 },
  { id: 5, name: 'Euralille', location: '100 centre Euralille, 59777 Lille', collector: 'ChargePlus', power: 350, createdAt: '2022-01-30', brandID: 2 },
];
let nextId = 6;

async function readJson(req) {
  let body = '';
  for await (const chunk of req) body += chunk;
  return JSON.parse(body);
}

createServer(async (req, res) => {
  const send = (status, data) => {
    res.writeHead(status, {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    });
    res.end(data === undefined ? undefined : JSON.stringify(data));
  };

  if (req.method === 'OPTIONS') return send(204);

  const { pathname } = new URL(req.url, `http://localhost:${PORT}`);
  const [, resource, id] =
    pathname.match(new RegExp(`^${BASE}/(charging-stations|brands)(?:/(\\d+))?$`)) ?? [];
  const list = resource === 'brands' ? brands : stations;
  const item = id && list.find((x) => x.id === Number(id));

  if (!resource || (id && !item)) return send(404, { message: 'Introuvable' });
  if (req.method === 'GET') return send(200, item ?? list);

  if (resource === 'charging-stations' && req.method === 'POST' && !id) {
    try {
      const station = { ...(await readJson(req)), id: nextId++ };
      stations.push(station);
      return send(201, station);
    } catch {
      return send(400, { message: 'JSON invalide' });
    }
  }
  if (resource === 'charging-stations' && req.method === 'DELETE' && id) {
    stations = stations.filter((station) => station !== item);
    return send(204);
  }
  return send(405, { message: 'Méthode non autorisée' });
}).listen(PORT, () => console.log(`API locale : http://localhost:${PORT}${BASE}/charging-stations`));
