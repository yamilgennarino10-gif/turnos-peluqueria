export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const { cliente, hora, servicio, local_id } = req.body;

  try {
    const response = await fetch('https://api.onesignal.com/notifications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Key ${process.env.ONESIGNAL_REST_API_KEY}`,
      },
      body: JSON.stringify({
        app_id: '46d71b43-c2d4-48c8-b738-59d6cf6be525',
        filters: [
          { field: 'tag', key: 'rol', relation: '=', value: 'peluquero' },
          { operator: 'AND' },
          { field: 'tag', key: 'local_id', relation: '=', value: local_id || 'peluqueria-estilo' }
        ],
        headings: { en: '¡Nuevo turno reservado!' },
        contents: { en: `${cliente} reservó ${servicio || 'un turno'} a las ${hora}` }
      }),
    });

    const data = await response.json();
    return res.status(200).json({ ok: true, data });
  } catch (error) {
    return res.status(500).json({ error: 'Error enviando notificación' });
  }
}
